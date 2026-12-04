import { ChatMessage } from '../types/chat';
import { formatDayLabel } from './format';

const GAP_AFTER_DIVIDER = 6;
const GAP_BETWEEN_MESSAGES = 12;
const GAP_BEFORE_DIVIDER = 16;

export type ThreadRow =
  | { type: 'day'; key: string; label: string; gapAbove: number }
  | { type: 'message'; key: string; message: ChatMessage; gapAbove: number };

/** Oldest-first messages with a day divider wherever the day changes. */
export const toThreadRows = (
  messages: ChatMessage[],
  now = Date.now(),
): ThreadRow[] => {
  const rows: ThreadRow[] = [];
  let day = '';
  messages.forEach(message => {
    const label = formatDayLabel(message.createdAt, now);
    const isNewDay = label !== day;
    if (isNewDay) {
      rows.push({
        type: 'day',
        key: `day-${label}`,
        label,
        gapAbove: rows.length ? GAP_BEFORE_DIVIDER : 0,
      });
      day = label;
    }
    rows.push({
      type: 'message',
      key: message.id,
      message,
      gapAbove: isNewDay ? GAP_AFTER_DIVIDER : GAP_BETWEEN_MESSAGES,
    });
  });
  return rows;
};
