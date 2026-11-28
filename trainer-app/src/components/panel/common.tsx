import { t, th } from '../../i18n';
import type { MessageKey } from '../../i18n/en';
import type { CountryIndex } from '../../services/country/countryIndex';
import type { MessageParams } from '../../types/i18n';
import type { StudySet } from '../../types/trainer';

/** A trusted-HTML message (`th`) as the content of a paragraph. */
export function HtmlP({ k, params, style }: { k: MessageKey; params?: MessageParams; style?: React.CSSProperties }) {
  return <p style={style} dangerouslySetInnerHTML={{ __html: th(k, params) }} />;
}

/** Bolds the river joiner in a town name: Bar<b>-sur-</b>Seine. */
export function Joiner({ name }: { name: string }) {
  const m = /(-sur-|-en-|-sous-)/.exec(name);
  if (!m) return <>{name}</>;
  return (
    <>
      {name.slice(0, m.index)}
      <b>{m[1]}</b>
      {name.slice(m.index + m[1].length)}
    </>
  );
}

/** The country's tips for the study set (trusted HTML from its copy). */
export function TipsCard({ ix, set }: { ix: CountryIndex; set: StudySet }) {
  return (
    <div className="card">
      <p className="k">{t('tips.heading')}</p>
      <p style={{ margin: 0, fontSize: 15 }} dangerouslySetInnerHTML={{ __html: ix.copy.tips[set] ?? '' }} />
    </div>
  );
}

/** The inner card of the panel (info, zone legend). */
export const CARD_STYLE: React.CSSProperties = { marginTop: 12, background: 'var(--bg)' };
