import {
  formatAge,
  formatListingCount,
  formatMemberSince,
  formatPercent,
  formatPrice,
  formatRelativeDate,
  formatResponseTime,
  formatTimeAgo,
} from '../src/utils/format';

const NOW = Date.parse('2026-10-15T12:00:00Z');
const ago = (ms: number) => new Date(NOW - ms).toISOString();
const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

describe('formatAge', () => {
  it.each([
    [30 * 1000, 'now'],
    [12 * MINUTE, '12m'],
    [2 * HOUR, '2h'],
    [3 * DAY, '3d'],
    [15 * DAY, '2w'],
  ])('formats %ims as %s', (elapsed, expected) => {
    expect(formatAge(ago(elapsed), NOW)).toBe(expected);
  });

  it('treats future timestamps as now', () => {
    expect(formatAge(ago(-5 * MINUTE), NOW)).toBe('now');
  });
});

describe('formatTimeAgo', () => {
  it('adds the suffix used on listings', () => {
    expect(formatTimeAgo(ago(2 * HOUR), NOW)).toBe('2h ago');
  });
});

describe('formatPrice', () => {
  it('groups thousands', () => {
    expect(formatPrice(42000)).toBe('AED 42,000');
  });
});

describe('profile formatters', () => {
  it('formats the member-since date', () => {
    expect(formatMemberSince('2024-01-12T00:00:00Z')).toBe(
      'Member since Jan 2024',
    );
  });

  it('formats a response rate', () => {
    expect(formatPercent(0.956)).toBe('96%');
  });

  it.each([
    [35, '<1hr'],
    [180, '3hr'],
    [60 * 24, '1 day'],
    [60 * 72, '3 days'],
  ])('formats a %i minute reply as %s', (minutes, expected) => {
    expect(formatResponseTime(minutes)).toBe(expected);
  });

  it.each([
    [2 * HOUR, 'Today'],
    [DAY, '1 day ago'],
    [14 * DAY, '2 weeks ago'],
    [31 * DAY, '1 month ago'],
    [400 * DAY, '1 year ago'],
  ])('formats %ims ago as %s', (elapsed, expected) => {
    expect(formatRelativeDate(ago(elapsed), NOW)).toBe(expected);
  });

  it('pluralises listing counts', () => {
    expect(formatListingCount(1)).toBe('1 listing');
    expect(formatListingCount(5832)).toBe('5,832 listings');
  });
});
