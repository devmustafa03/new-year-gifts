import { faces, type Faces, type FacesId } from "./faces";
import measured from "./letter-widths.json";

interface Letters {
  letters: number[];
  lefts: number[];
  rights: number[];
  pairs: Record<string, number>;
}

const UNITS_PER_EM = 1000;
/** For a letter that was never measured. A little wide, so the line still fits. */
const UNKNOWN = 700;
/** A name this many times its type size wide still looks large on one line of a wide screen. */
const ONE_LINE = 11;

const asSet = (line: string, face: Faces) => [...(face.caps ? line.toUpperCase() : line)];
const at = (values: readonly number[], letter: string | undefined) =>
  letter === undefined ? undefined : values[measured.order.indexOf(letter)];

/** How many times its own type size a line of display type is wide. */
export function emWidth(line: string, id: FacesId): number {
  const face: Faces = faces[id];
  const { letters, pairs }: Letters = measured.faces[id];
  const text = asSet(line, face);
  const units = text.reduce(
    (sum, letter, index) =>
      sum + (at(letters, letter) ?? UNKNOWN) + (pairs[letter + (text[index + 1] ?? "")] ?? 0),
    0,
  );
  return units / UNITS_PER_EM + face.tracking * (text.length - 1);
}

/**
 * A line as it is drawn. Letters stand a little way in from both ends of their line, by `lead` at
 * the start and `tail` at the end, so a line sized by `width` and moved by `lead` reaches both
 * margins exactly.
 */
export function inkOf(line: string, id: FacesId): { width: number; lead: number; tail: number } {
  const { lefts, rights }: Letters = measured.faces[id];
  const text = asSet(line, faces[id]);
  const lead = (at(lefts, text[0]) ?? 0) / UNITS_PER_EM;
  const tail = (at(rights, text.at(-1)) ?? 0) / UNITS_PER_EM;
  return { width: emWidth(line, id) - lead - tail, lead, tail };
}

export type NameShape = ReturnType<typeof nameShape>;

/** How the name sits on a narrow screen and on a wide one, as custom properties for its CSS. */
export function nameShape(lines: readonly string[], id: FacesId, mostOnOneLine = ONE_LINE) {
  const joined = inkOf(lines.join(" "), id).width;
  const oneLine = lines.length === 1 || joined <= mostOnOneLine;
  const inks = lines.map((line) => inkOf(line, id));
  const broken = Math.max(...inks.map(({ width }) => width));
  const style = [
    `--em-tall:${broken.toFixed(3)}`,
    `--lines-tall:${lines.length}`,
    `--em-wide:${(oneLine ? joined : broken).toFixed(3)}`,
    `--lines-wide:${oneLine ? 1 : lines.length}`,
  ].join(";");
  return { oneLine, style, leads: inks.map(({ lead }) => lead) };
}
