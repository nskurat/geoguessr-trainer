/*
 * Label collisions: where to put labels so they stay readable. Positions and sizes are in
 * screen pixels, so the answer changes with the zoom: a label moved or hidden at the full view
 * goes back to its place once zooming in has separated it from its neighbours.
 */

export interface LabelBox {
  key: string;
  /** Centre of the label. */
  x: number;
  y: number;
  width: number;
  height: number;
  /** Higher is placed first and keeps its spot when two collide (e.g. on-screen area). */
  priority: number;
  /** Other offsets (px) to try, in order, before hiding the label (e.g. still inside its area). */
  alternatives?: { dx: number; dy: number }[];
}

export interface Placement {
  /** Labels that fit nowhere: hide them. */
  hidden: Set<string>;
  /** Labels placed at an alternative: their offset in px. */
  moved: Record<string, { dx: number; dy: number }>;
}

/** Approximate box of a one-line label in a bold sans of `fontSize` px (until it can be measured). */
export function estimateLabelSize(text: string, fontSize: number): { width: number; height: number } {
  // Archivo 800 (the region labels) averages about 0.5 em per character.
  return { width: text.length * fontSize * 0.52, height: fontSize * 1.15 };
}

/** Line height of a wrapped label, in em. */
export const LABEL_LINE_EM = 1.15;

/** Approximate box of a label of several centred lines. */
export function estimateLinesSize(lines: string[], fontSize: number): { width: number; height: number } {
  const sizes = lines.map((l) => estimateLabelSize(l, fontSize));
  return { width: Math.max(...sizes.map((s) => s.width)), height: lines.length * fontSize * LABEL_LINE_EM };
}

/**
 * A unit's codes in the fewest lines (up to six codes each) that fit its box on screen, or null when none do. One code
 * always stands: it is no wider than a unit's name.
 */
export function fitCodeLines(codes: string[], box: { width: number; height: number }, fontSize: number): string[] | null {
  if (codes.length === 1) return codes;
  for (let perLine = Math.min(6, codes.length); perLine > 0; perLine--) {
    const lines: string[] = [];
    for (let i = 0; i < codes.length; i += perLine) lines.push(codes.slice(i, i + perLine).join(' '));
    const size = estimateLinesSize(lines, fontSize);
    if (size.width <= box.width && size.height <= box.height) return lines;
  }
  return null;
}

type Rect = { x: number; y: number; width: number; height: number };
const overlap = (a: Rect, b: Rect, gap: number) =>
  Math.abs(a.x - b.x) * 2 < a.width + b.width + 2 * gap && Math.abs(a.y - b.y) * 2 < a.height + b.height + 2 * gap;

/**
 * Places labels greedily, highest priority first (ties in input order): each goes at its anchor
 * if it is at least `gap` px clear of every label placed before it, else at its first
 * alternative that is, else it is hidden.
 */
export function placeLabels(labels: LabelBox[], gap = 2): Placement {
  const order = labels.map((l, i) => ({ l, i })).sort((a, b) => b.l.priority - a.l.priority || a.i - b.i);
  const placed: Rect[] = [];
  const hidden = new Set<string>();
  const moved: Placement['moved'] = {};
  for (const { l } of order) {
    const spots = [{ dx: 0, dy: 0 }, ...(l.alternatives ?? [])];
    const spot = spots.find((o) => !placed.some((p) => overlap(p, { ...l, x: l.x + o.dx, y: l.y + o.dy }, gap)));
    if (!spot) {
      hidden.add(l.key);
      continue;
    }
    placed.push({ ...l, x: l.x + spot.dx, y: l.y + spot.dy });
    if (spot.dx || spot.dy) moved[l.key] = spot;
  }
  return { hidden, moved };
}

/**
 * Offsets that keep a label's anchor inside its area: up and down by one and two lines, and
 * left and right by a quarter of its width, kept when `inside` accepts the moved anchor.
 */
export function nudges(
  label: Pick<LabelBox, 'x' | 'y' | 'width' | 'height'>,
  inside: (x: number, y: number) => boolean,
): { dx: number; dy: number }[] {
  const h = label.height * 1.1;
  const w = label.width / 4;
  return [
    { dx: 0, dy: -h },
    { dx: 0, dy: h },
    { dx: -w, dy: 0 },
    { dx: w, dy: 0 },
    { dx: 0, dy: -2 * h },
    { dx: 0, dy: 2 * h },
    { dx: -w, dy: -h },
    { dx: w, dy: -h },
    { dx: -w, dy: h },
    { dx: w, dy: h },
  ].filter((o) => inside(label.x + o.dx, label.y + o.dy));
}

/**
 * The map's side edges in screen px (map units × `z`): those of the `framed` view, or of the box (`width` px) where it is
 * wider. Panning does not move them, so names keep their sides.
 */
export function sideEdges(framed: { x: number; w: number }, z: number, width: number): { left: number; right: number } {
  const middle = (framed.x + framed.w / 2) * z;
  const half = Math.max(framed.w * z, width) / 2;
  return { left: middle - half, right: middle + half };
}

export interface DotName {
  key: string;
  /** The dot's centre, px. */
  x: number;
  y: number;
  text: string;
}

/**
 * Which dot names go left of their dot. Every name starts right of its dot (`offset` px away);
 * a name whose box covers another shown dot (`dots`, `radius` px around each) or another name
 * moves left when the box there covers fewer of them, judged against every other name where it
 * sits now (two passes). A name cut at a side edge of the map (`edges`) costs more than one
 * covered thing, less than two. Positions are in screen pixels, so the answer changes with the zoom.
 */
export function dotNamesOnLeft(
  names: DotName[],
  dots: { x: number; y: number }[],
  fontSize: number,
  offset: number,
  radius: number,
  edges: { left: number; right: number } = { left: -Infinity, right: Infinity },
): Set<string> {
  const height = fontSize * 1.15;
  const sides = names.map((n) => {
    const w = estimateLabelSize(n.text, fontSize).width;
    return {
      right: { x: n.x + offset + w / 2, y: n.y, width: w, height },
      left: { x: n.x - offset - w / 2, y: n.y, width: w, height },
    };
  });
  const onLeft = names.map(() => false);
  const box = (i: number) => (onLeft[i] ? sides[i].left : sides[i].right);
  const cut = (b: Rect) => b.x - b.width / 2 < edges.left || b.x + b.width / 2 > edges.right;
  const conflicts = (b: Rect, i: number) =>
    (cut(b) ? 1.5 : 0) +
    dots.filter(
      (d) =>
        (d.x !== names[i].x || d.y !== names[i].y) &&
        overlap(b, { x: d.x, y: d.y, width: 2 * radius, height: 2 * radius }, 0),
    ).length + names.filter((_, j) => j !== i && overlap(b, box(j), 1)).length;
  for (let pass = 0; pass < 2; pass++) {
    names.forEach((_, i) => {
      const r = conflicts(sides[i].right, i);
      onLeft[i] = r > 0 && conflicts(sides[i].left, i) < r;
    });
  }
  return new Set(names.filter((_, i) => onLeft[i]).map((n) => n.key));
}

/**
 * Dot names that must not cover each other (a pattern's examples crowd one province): each stays
 * on its side (`onLeft`, from `dotNamesOnLeft`), else takes the other, else is hidden until a
 * zoom makes room; earlier names win. A name never goes left past `minX`, the map's edge.
 */
export function fitDotNames(
  names: DotName[],
  onLeft: Set<string>,
  fontSize: number,
  offset: number,
  minX: number,
): { left: Set<string>; hidden: Set<string> } {
  const sideX = (n: DotName, left: boolean) => {
    const w = estimateLabelSize(n.text, fontSize).width;
    return left ? n.x - offset - w / 2 : n.x + offset + w / 2;
  };
  const starts = new Map<string, boolean>();
  const { hidden, moved } = placeLabels(
    names.map((n, i) => {
      const size = estimateLabelSize(n.text, fontSize);
      const leftFits = n.x - offset - size.width >= minX;
      const left = onLeft.has(n.key) && leftFits;
      starts.set(n.key, left);
      const other = sideX(n, !left) - sideX(n, left);
      return {
        key: n.key,
        x: sideX(n, left),
        y: n.y,
        ...size,
        priority: -i,
        alternatives: left || leftFits ? [{ dx: other, dy: 0 }] : [],
      };
    }),
    1,
  );
  return { left: new Set(names.filter((n) => starts.get(n.key) !== (n.key in moved)).map((n) => n.key)), hidden };
}
