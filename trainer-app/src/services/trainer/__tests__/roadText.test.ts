import { describe, expect, it } from 'vitest';
import { areaNames, roadAnnouncement, roadHint } from '../roadText';
import { newPracticeRound } from '../round';
import { de, settingsOf } from './fixtures';

const round = (patch: object = {}) => ({ ...newPracticeRound(1, ['a7'], () => 0), current: 'a7', last: 'a7', ...patch });
const find = settingsOf({ set: 'road', mode: 'practice', kind: 'find' });
const name = settingsOf({ set: 'road', mode: 'practice', kind: 'name' });

describe('roadHint', () => {
  it('states the rule and the neighbours in the pattern, and pulses them', () => {
    const hint = roadHint(de, de.roadById.a7);
    expect(hint.text).toBe(
      'Odd numbers run mainly north–south; the A 7 lies between the A 5 and the A 9; the A 7 is also the E 45, E 43.',
    );
    expect(hint.pulse).toEqual(['a5', 'a9']);
  });

  it('falls back to the regions crossed for a road with no rule and no neighbours', () => {
    const bare = { ...de.roadById.a7, rules: [], between: [], crosses: [], altRefs: [] };
    const hint = roadHint(de, bare);
    expect(hint.pulse).toEqual([]);
    expect(hint.text).toMatch(/^The A 7 runs through Baden-Württemberg, Bayern, Hessen, .*Schleswig-Holstein\.$/);
  });
});

describe('areaNames', () => {
  it('names the departments of the codes and skips unknown ones', () => {
    expect(areaNames(de, ['BY', 'XX', 'HE'])).toEqual(['Bayern', 'Hessen']);
  });
});

describe('roadAnnouncement', () => {
  it('is empty outside a road practice question', () => {
    expect(roadAnnouncement(de, settingsOf({ set: 'dep', mode: 'practice' }), round())).toBe('');
    expect(roadAnnouncement(de, settingsOf({ set: 'road', mode: 'learn' }), round())).toBe('');
    expect(roadAnnouncement(de, find, null)).toBe('');
    expect(roadAnnouncement(de, find, round({ current: null, last: null }))).toBe('');
  });

  it('announces the question, and the name kind\'s choice', () => {
    expect(roadAnnouncement(de, find, round())).toBe('Find the A 7.');
    expect(roadAnnouncement(de, name, round())).toBe(
      'Which road is this? The highlighted road runs between Flensburg – Füssen. Choose one of the numbers.',
    );
  });

  it('announces neutral taps, wrong roads, the hint and the reveal in words', () => {
    expect(roadAnnouncement(de, find, round({ nudge: 'none' }))).toBe('Tap on a road.');
    expect(roadAnnouncement(de, find, round({ nudge: 'zoom' }))).toBe('Zoom in: roads appear as you zoom.');
    const wrong = { text: 'That’s the A 5.', tone: 'no' as const };
    expect(roadAnnouncement(de, find, round({ feedback: wrong }))).toBe('Wrong. That’s the A 5.');
    expect(roadAnnouncement(de, find, round({ feedback: wrong, hint: 'Odd roads run north.' }))).toBe(
      'Wrong. That’s the A 5. Hint: Odd roads run north.',
    );
    const here = { text: 'Here is the A 7. Tap it to continue.', tone: 'no' as const };
    expect(roadAnnouncement(de, find, round({ feedback: here, locked: true }))).toContain('Here is the A 7.');
  });

  it('announces a right answer without calling it wrong', () => {
    const ok = { text: 'Correct! Found in 4 s', tone: 'ok' as const };
    expect(roadAnnouncement(de, find, round({ feedback: ok, current: null }))).toBe('Correct! Found in 4 s');
  });
});
