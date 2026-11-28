/*
 * Label collisions: which labels to fade out so the rest stay readable. Positions and sizes
 * are in screen pixels, so the answer changes with the zoom: a label hidden at the full view
 * comes back once zooming in has separated it from its neighbours.
 */

export interface LabelBox {
  key: string;
  /** Centre of the label. */
  x: number;
  y: number;
  width: number;
  height: number;
  /** Higher keeps its label when two collide. */
  priority: number;
}

/** Approximate box of a one-line label in a bold sans of `fontSize` px (until it can be measured). */
export function estimateLabelSize(text: string, fontSize: number): { width: number; height: number } {
  // Archivo 800 (the region labels) averages about 0.5 em per character.
  return { width: text.length * fontSize * 0.52, height: fontSize * 1.15 };
}

const overlap = (a: LabelBox, b: LabelBox, gap: number) =>
  Math.abs(a.x - b.x) * 2 < a.width + b.width + 2 * gap && Math.abs(a.y - b.y) * 2 < a.height + b.height + 2 * gap;

/**
 * The keys of the labels to hide: greedily, highest priority first (ties in input order), a
 * label is kept only if it is at least `gap` px clear of every label kept before it.
 */
export function collidingLabels(labels: LabelBox[], gap = 2): Set<string> {
  const order = labels.map((l, i) => ({ l, i })).sort((a, b) => b.l.priority - a.l.priority || a.i - b.i);
  const kept: LabelBox[] = [];
  const hidden = new Set<string>();
  for (const { l } of order) {
    if (kept.some((k) => overlap(k, l, gap))) hidden.add(l.key);
    else kept.push(l);
  }
  return hidden;
}
