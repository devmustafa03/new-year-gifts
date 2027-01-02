"""Prints every building in a box, one GeoJSON feature to a line, from Overture's open data.

    uvx --from overturemaps python scripts/place/roofs.py --box=<west>,<south>,<east>,<north>

`overturemaps download` needs an index on Overture's server, which answers "410 Gone" for every
release of 2026 since New Year (https://github.com/OvertureMaps/stac/issues/298). Without it the tool
reads all 512 files. So this keeps an index of its own: made once for each release from the
files' footers, in a few minutes, and then only the pieces that touch the box are read.
"""

import argparse
import json
import os
from collections.abc import Iterator
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pyarrow.compute as pc
import pyarrow.parquet as pq
import shapely
from pyarrow import fs

RELEASES = "overturemaps-us-west-2/release"
INDEXES = Path(__file__).resolve().parents[2] / "data/private/buildings"
SIDES = ("xmin", "ymin", "xmax", "ymax")
FOOTERS_AT_ONCE = 24

Box = tuple[float, float, float, float]


def touches(one: Box, other: Box) -> bool:
    """Whether two boxes of west, south, east and north share any ground."""
    return one[0] <= other[2] and other[0] <= one[2] and one[1] <= other[3] and other[1] <= one[3]


def boxes_of(path: str, store: fs.FileSystem) -> list[Box]:
    """The ground that each row group of a file covers, out of its footer."""
    footer = pq.read_metadata(path, filesystem=store)
    groups = [footer.row_group(number) for number in range(footer.num_row_groups)]
    return [box_of(group) for group in groups]


def box_of(group: pq.RowGroupMetaData) -> Box:
    columns = (group.column(number) for number in range(group.num_columns))
    ranges = {
        column.path_in_schema: column.statistics
        for column in columns
        if column.path_in_schema.startswith("bbox.")
    }
    west, south = ranges["bbox.xmin"].min, ranges["bbox.ymin"].min
    return west, south, ranges["bbox.xmax"].max, ranges["bbox.ymax"].max


def newest_release(store: fs.FileSystem) -> str:
    return max(entry.base_name for entry in store.get_file_info(fs.FileSelector(RELEASES)))


def index_of(release: str, store: fs.FileSystem) -> dict[str, list[Box]]:
    """File by file, the ground that its row groups cover. Kept on disk, because a release never changes."""
    kept = INDEXES / f"{release}.json"
    if kept.exists():
        return json.loads(kept.read_text())
    folder = fs.FileSelector(f"{RELEASES}/{release}/theme=buildings/type=building/")
    paths = [entry.path for entry in store.get_file_info(folder)]
    with ThreadPoolExecutor(FOOTERS_AT_ONCE) as pool:
        index = dict(zip(paths, pool.map(lambda path: boxes_of(path, store), paths), strict=True))
    INDEXES.mkdir(parents=True, exist_ok=True)
    unfinished = kept.with_suffix(f".{os.getpid()}")
    unfinished.write_text(json.dumps(index))
    unfinished.rename(kept)
    return index


def buildings(box: Box, index: dict[str, list[Box]], store: fs.FileSystem) -> Iterator[str]:
    for path, covered in index.items():
        groups = [number for number, ground in enumerate(covered) if touches(ground, box)]
        if not groups:
            continue
        table = pq.ParquetFile(path, filesystem=store).read_row_groups(groups, ["geometry", "bbox"])
        xmin, ymin, xmax, ymax = (pc.struct_field(table["bbox"], side) for side in SIDES)
        across = pc.and_(pc.less_equal(xmin, box[2]), pc.greater_equal(xmax, box[0]))
        along = pc.and_(pc.less_equal(ymin, box[3]), pc.greater_equal(ymax, box[1]))
        for shape in table.filter(pc.and_(across, along))["geometry"].to_pylist():
            geometry = json.loads(shapely.to_geojson(shapely.from_wkb(shape)))
            yield json.dumps({"type": "Feature", "properties": {}, "geometry": geometry})


def main() -> None:
    options = argparse.ArgumentParser(description="Every building in a box, as GeoJSON lines.")
    options.add_argument("--box", required=True, help="west,south,east,north in degrees")
    west, south, east, north = (float(side) for side in options.parse_args().box.split(","))
    store = fs.S3FileSystem(
        anonymous=True, region="us-west-2", connect_timeout=20, request_timeout=60
    )
    index = index_of(newest_release(store), store)
    for line in buildings((west, south, east, north), index, store):
        print(line)


if __name__ == "__main__":
    main()
