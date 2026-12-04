/** "kamran@gmail.com" -> "k*****@gmail.com" */
export const maskEmail = (email: string): string => {
  const [name, domain] = email.split('@');
  if (!name || !domain) return email;
  return `${name[0]}${'*'.repeat(Math.max(name.length - 1, 1))}@${domain}`;
};

/** "Ahmed K." -> "Ahmed" */
export const firstName = (name: string): string => name.split(' ')[0];

/** 45 -> "0:45" */
export const formatCountdown = (totalSeconds: number): string => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

/** (8, 1) -> "8 Photos - 1 Video"; (1, 0) -> "1 Photo" */
export const formatMediaCount = (photos: number, videos: number): string => {
  const plural = (count: number, noun: string) =>
    `${count} ${noun}${count === 1 ? '' : 's'}`;
  const photoText = plural(photos, 'Photo');
  return videos ? `${photoText} - ${plural(videos, 'Video')}` : photoText;
};

/** 42000 -> "AED 42,000" */
export const formatPrice = (amount: number): string =>
  `AED ${formatCount(amount)}`;

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;
const WEEK_MS = 7 * DAY_MS;

/** ISO timestamp -> "Just now" | "12m ago" | "2h ago" | "3d ago" */
export const formatTimeAgo = (iso: string, now = Date.now()): string => {
  const elapsed = Math.max(now - new Date(iso).getTime(), 0);
  if (elapsed < MINUTE_MS) return 'Just now';
  if (elapsed < HOUR_MS) return `${Math.floor(elapsed / MINUTE_MS)}m ago`;
  if (elapsed < DAY_MS) return `${Math.floor(elapsed / HOUR_MS)}h ago`;
  return `${Math.floor(elapsed / DAY_MS)}d ago`;
};

/** ISO timestamp -> "now" | "12m" | "2h" | "3d" | "5w", for compact lists. */
export const formatAge = (iso: string, now = Date.now()): string => {
  const elapsed = Math.max(now - new Date(iso).getTime(), 0);
  if (elapsed < MINUTE_MS) return 'now';
  if (elapsed < HOUR_MS) return `${Math.floor(elapsed / MINUTE_MS)}m`;
  if (elapsed < DAY_MS) return `${Math.floor(elapsed / HOUR_MS)}h`;
  if (elapsed < WEEK_MS) return `${Math.floor(elapsed / DAY_MS)}d`;
  return `${Math.floor(elapsed / WEEK_MS)}w`;
};

/** 1 -> "1 listing", 5832 -> "5,832 listings" */
export const formatListingCount = (count: number) =>
  `${formatCount(count)} ${count === 1 ? 'listing' : 'listings'}`;

/** 5832 -> "5,832" */
export const formatCount = (count: number) =>
  Math.round(count)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/** ISO date -> "Member since Jan 2024" */
export const formatMemberSince = (iso: string): string => {
  const date = new Date(iso);
  return `Member since ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
};

/** 0.96 -> "96%" */
export const formatPercent = (ratio: number): string =>
  `${Math.round(ratio * 100)}%`;

/** Typical reply time in minutes -> "<1hr" | "3hr" | "2 days" */
export const formatResponseTime = (minutes: number): string => {
  if (minutes < 60) return '<1hr';
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}hr`;
  const days = Math.round(hours / 24);
  return days === 1 ? '1 day' : `${days} days`;
};

const plural = (count: number, unit: string) =>
  `${count} ${unit}${count === 1 ? '' : 's'} ago`;

/** ISO timestamp -> "Today" | "3 days ago" | "2 weeks ago" | "1 month ago" | "2 years ago" */
export const formatRelativeDate = (iso: string, now = Date.now()): string => {
  const days = Math.floor(Math.max(now - new Date(iso).getTime(), 0) / DAY_MS);
  if (days < 1) return 'Today';
  if (days < 7) return plural(days, 'day');
  if (days < 30) return plural(Math.floor(days / 7), 'week');
  if (days < 365) return plural(Math.floor(days / 30), 'month');
  return plural(Math.floor(days / 365), 'year');
};

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const startOfDay = (time: number) => new Date(time).setHours(0, 0, 0, 0);

/** Calendar days between the timestamp and now, in the device's time zone. */
const daysAgo = (iso: string, now: number) =>
  Math.round((startOfDay(now) - startOfDay(new Date(iso).getTime())) / DAY_MS);

/** Inbox time: "now" | "18m" | "3h" (today) | "Yesterday" | "Mon" | "12 Sep" */
export const formatChatTime = (iso: string, now = Date.now()): string => {
  const date = new Date(iso);
  const days = daysAgo(iso, now);
  if (days <= 0) {
    const elapsed = Math.max(now - date.getTime(), 0);
    if (elapsed < MINUTE_MS) return 'now';
    if (elapsed < HOUR_MS) return `${Math.floor(elapsed / MINUTE_MS)}m`;
    return `${Math.floor(elapsed / HOUR_MS)}h`;
  }
  if (days === 1) return 'Yesterday';
  if (days < 7) return WEEKDAYS[date.getDay()];
  return `${date.getDate()} ${MONTHS[date.getMonth()]}`;
};

/** "Last message 18m ago" | "Last message Yesterday" | "Last message Mon" */
export const formatLastMessage = (iso: string, now = Date.now()): string => {
  const time = formatChatTime(iso, now);
  if (time === 'now') return 'Last message just now';
  return `Last message ${/^\d/.test(time) ? `${time} ago` : time}`;
};

/** ISO timestamp -> "10:02", 24-hour, in the device's time zone. */
export const formatClockTime = (iso: string): string => {
  const date = new Date(iso);
  const pad = (value: number) => value.toString().padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

/** "2026-10-01" -> "1 October 2026" */
export const formatLongDate = (isoDate: string): string => {
  const [year, month, day] = isoDate.slice(0, 10).split('-').map(Number);
  return `${day} ${MONTH_NAMES[month - 1]} ${year}`;
};

/** Chat day divider: "Today" | "Yesterday" | "23 September" | "23 September 2025" */
export const formatDayLabel = (iso: string, now = Date.now()): string => {
  const days = daysAgo(iso, now);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  const date = new Date(iso);
  const label = `${date.getDate()} ${MONTH_NAMES[date.getMonth()]}`;
  return date.getFullYear() === new Date(now).getFullYear()
    ? label
    : `${label} ${date.getFullYear()}`;
};
