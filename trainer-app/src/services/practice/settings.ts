import {
  MODES,
  QUESTION_KINDS,
  STUDY_SETS,
  type Mode,
  type QuestionKind,
  type StudySet,
} from '../../types/trainer';
import { META_CATEGORIES, type MetaCategory } from '../../types/geo';

export type AskBy = 'name' | 'num' | 'mix';
export type LabelMode = 'auto' | 'num' | 'name' | 'sign' | 'off';
export type RoundSize = '10' | '20' | '40' | 'all';
export type PhoneFilter = 'border' | 'all';

/** Everything the control bar sets. Persisted per country. */
export interface Settings {
  set: StudySet;
  mode: Mode;
  kind: QuestionKind;
  /** Region key, or 'all'. */
  scope: string;
  ask: AskBy;
  labels: LabelMode;
  /** River id, or 'all'. */
  river: string;
  size: RoundSize;
  phoneFilter: PhoneFilter;
  /**
   * The set's second pair of question types, where the country has them: exact area codes ("47") rather than
   * zones, names as signs write them rather than in Latin (docs/specs/sign-names.md).
   */
  exact: boolean;
  /** Country meta: the category drilled in Practice, or 'all'. */
  cat: 'all' | MetaCategory;
  /** The relief layer under the Learn map (the map's Relief button); false when the country has none. */
  relief: boolean;
  /** The relief under the `land` set's Learn map; separate from `relief` so other sets are unchanged. */
  landRelief: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  set: 'reg',
  mode: 'learn',
  kind: 'find',
  scope: 'all',
  ask: 'name',
  labels: 'auto',
  river: 'all',
  size: '20',
  phoneFilter: 'border',
  exact: false,
  cat: 'all',
  relief: false,
  landRelief: true,
};

const oneOf = <T extends string>(allowed: readonly T[], value: unknown, fallback: T): T =>
  allowed.includes(value as T) ? (value as T) : fallback;

/**
 * Settings from whatever was persisted, falling back to the default for any
 * field that is missing or no longer valid (e.g. a region key from older data, or a
 * study set the country does not offer).
 */
export function normalizeSettings(
  raw: unknown,
  valid: { regionKeys: string[]; riverIds: string[]; sets?: readonly StudySet[]; relief?: boolean },
): Settings {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const d = DEFAULT_SETTINGS;
  return {
    set: oneOf(valid.sets ?? STUDY_SETS, r.set, (valid.sets ?? STUDY_SETS)[0]),
    mode: oneOf(MODES, r.mode, d.mode),
    kind: oneOf(QUESTION_KINDS, r.kind, d.kind),
    scope: oneOf(['all', ...valid.regionKeys], r.scope, d.scope),
    ask: oneOf(['name', 'num', 'mix'] as const, r.ask, d.ask),
    labels: oneOf(['auto', 'num', 'name', 'sign', 'off'] as const, r.labels, d.labels),
    river: oneOf(['all', ...valid.riverIds], r.river, d.river),
    size: oneOf(['10', '20', '40', 'all'] as const, r.size, d.size),
    phoneFilter: oneOf(['border', 'all'] as const, r.phoneFilter, d.phoneFilter),
    exact: r.exact === true,
    cat: oneOf(['all', ...META_CATEGORIES] as const, r.cat, d.cat),
    relief: valid.relief === true && r.relief === true,
    landRelief: valid.relief === true && r.landRelief !== false,
  };
}

/**
 * `settings` with a question kind the study set offers: "Place towns" exists only for rivers
 * and place names (and as "Old on new map" for successors), "Pick the dot" only for cities;
 * otherwise it falls back to "Find on map".
 */
export function fitKindToSet(settings: Settings): Settings {
  const townOk = settings.set === 'riv' || settings.set === 'nom' || settings.set === 'suc';
  if ((settings.kind === 'town' && !townOk) || (settings.kind === 'dot' && settings.set !== 'city'))
    return { ...settings, kind: 'find' };
  // Country meta asks "find" and "name" only.
  if (settings.set === 'meta' && settings.kind !== 'find' && settings.kind !== 'name')
    return { ...settings, kind: 'find' };
  return settings;
}
