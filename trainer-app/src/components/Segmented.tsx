/** One option of a segmented control. */
export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  hidden?: boolean;
}

interface Props<T extends string> {
  id: string;
  label: string;
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  big?: boolean;
  hidden?: boolean;
}

/**
 * The artifact's segmented control (`.seg`): a group of buttons, the chosen one marked with
 * `aria-pressed`. Hidden options stay in the DOM, like the imperative original.
 */
export function Segmented<T extends string>({ id, label, options, value, onChange, big, hidden }: Props<T>) {
  return (
    <div
      className={big ? 'seg big' : 'seg'}
      id={id}
      role="group"
      aria-label={label}
      style={hidden ? { display: 'none' } : undefined}
    >
      {options.map((o) => (
        <button
          key={o.value}
          data-v={o.value}
          aria-pressed={o.value === value}
          style={o.hidden ? { display: 'none' } : undefined}
          onClick={(e) => {
            e.currentTarget.blur();
            onChange(o.value);
          }}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
