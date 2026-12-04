import { ChatMessage } from '../src/types/chat';
import { toThreadRows } from '../src/utils/chatThread';

const NOW = new Date(2026, 9, 15, 14, 0).getTime();
const message = (id: string, day: number, hour: number): ChatMessage => ({
  id,
  chatId: 'chat',
  senderId: 'me',
  text: id,
  createdAt: new Date(2026, 9, day, hour).toISOString(),
  status: 'read',
});

describe('toThreadRows', () => {
  it('puts a divider before each new day and spaces the rows', () => {
    const rows = toThreadRows(
      [message('a', 14, 9), message('b', 14, 10), message('c', 15, 9)],
      NOW,
    );
    expect(rows.map(row => [row.type, row.key, row.gapAbove])).toEqual([
      ['day', 'day-Yesterday', 0],
      ['message', 'a', 6],
      ['message', 'b', 12],
      ['day', 'day-Today', 16],
      ['message', 'c', 6],
    ]);
  });

  it('is empty without messages', () => {
    expect(toThreadRows([], NOW)).toEqual([]);
  });
});
