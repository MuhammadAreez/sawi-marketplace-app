import {
  formatChatTime,
  formatClockTime,
  formatDayLabel,
  formatLastMessage,
} from '../src/utils/format';

const NOW = new Date(2026, 9, 15, 14, 30).getTime();
const at = (day: number, hour: number, minute = 0) =>
  new Date(2026, 9, day, hour, minute).toISOString();

describe('formatChatTime', () => {
  it.each([
    [at(15, 14, 30), 'now'],
    [at(15, 14, 12), '18m'],
    [at(15, 11, 0), '3h'],
    [at(14, 23, 0), 'Yesterday'],
    [at(12, 9, 0), 'Mon'],
    [at(2, 9, 0), '2 Oct'],
  ])('formats %s as %s', (iso, expected) => {
    expect(formatChatTime(iso, NOW)).toBe(expected);
  });
});

describe('formatLastMessage', () => {
  it('adds "ago" only to elapsed times', () => {
    expect(formatLastMessage(at(15, 14, 12), NOW)).toBe('Last message 18m ago');
    expect(formatLastMessage(at(14, 9), NOW)).toBe('Last message Yesterday');
    expect(formatLastMessage(at(15, 14, 30), NOW)).toBe(
      'Last message just now',
    );
  });
});

describe('chat thread labels', () => {
  it('pads the clock time', () => {
    expect(formatClockTime(at(15, 9, 5))).toBe('09:05');
  });

  it.each([
    [at(15, 8), 'Today'],
    [at(14, 8), 'Yesterday'],
    [at(1, 8), '1 October'],
    [new Date(2025, 8, 23).toISOString(), '23 September 2025'],
  ])('labels %s as %s', (iso, expected) => {
    expect(formatDayLabel(iso, NOW)).toBe(expected);
  });
});
