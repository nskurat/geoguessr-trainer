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
