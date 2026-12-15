import type { CountryIndex } from '../../services/country/countryIndex';
import type { Settings } from '../../services/practice/settings';
import type { ProgressStats } from '../../services/practice/spacedRepetition';
import type { PracticeRound } from '../../services/trainer/round';
import type { MetaCategory } from '../../types/geo';

/** What the side panel shows and does. */
export interface PanelProps {
  ix: CountryIndex;
  settings: Settings;
  round: PracticeRound | null;
  /** The learn-mode selection (see `learnSelection`). */
  selected: string | null;
  /** Codes of the departments drawn. */
  placed: ReadonlySet<string>;
  /** Progress over item ids of the current set. */
  stats: (items: string[]) => ProgressStats;
  /** Changes whenever the panel is redrawn (see ProgressBlock). */
  redraw: object;
  /** Whether the device only has touch (no keyboard shortcuts to advertise). */
  touchOnly: boolean;
  onSelect: (u: string) => void;
  /** Country meta, Learn: show another category. */
  onCategory?: (c: MetaCategory) => void;
  onPractise: () => void;
  onResetProgress: () => void;
  onChoose: (u: string) => void;
  onNext: () => void;
  onRestart: () => void;
  onPractiseMissed: (items: string[]) => void;
  onNewRound: () => void;
}
