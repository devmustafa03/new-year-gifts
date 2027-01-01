/** A tab icon drawn from the outline of the shop's own roof, lit, on the page's ground colour. */
export function roofIcon(roof: string | null, lamp: string, ground: string): string {
  const shape = roof ? { path: roof, ...boxOf(roof) } : null;
  const size = shape ? Math.max(shape.width, shape.height) * 1.45 : 100;
  const view = shape
    ? [shape.left + shape.width / 2 - size / 2, shape.top + shape.height / 2 - size / 2]
    : [-50, -50];
  const light = shape
    ? `<path fill="${lamp}" d="${shape.path}"/>`
    : `<circle fill="${lamp}" r="30"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${[...view, size, size].map(Math.round).join(" ")}"><path fill="${ground}" d="M${view.map(Math.round).join(" ")}h${Math.round(size)}v${Math.round(size)}h-${Math.round(size)}z"/>${light}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** The box around an outline written as "M x y l dx dy dx dy … z". */
export function boxOf(path: string) {
  const numbers = path.match(/-?\d+/g)?.map(Number) ?? [];
  const corners = numbers.reduce<{ x: number; y: number }[]>((points, value, index) => {
    if (index % 2 === 1) return points;
    const last = points.at(-1) ?? { x: 0, y: 0 };
    return [...points, { x: last.x + value, y: last.y + (numbers[index + 1] ?? 0) }];
  }, []);
  const [left, top] = [
    Math.min(...corners.map(({ x }) => x)),
    Math.min(...corners.map(({ y }) => y)),
  ];
  return {
    left,
    top,
    width: Math.max(...corners.map(({ x }) => x)) - left,
    height: Math.max(...corners.map(({ y }) => y)) - top,
  };
}
