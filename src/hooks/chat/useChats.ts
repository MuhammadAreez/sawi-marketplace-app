import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { chatService } from '../../services/chatService';
import { Chat, ChatFilter } from '../../types/chat';
import { queryKeys } from '../../utils/queryKeys';

const matches = (chat: Chat, text: string) =>
  chat.other.name.toLowerCase().includes(text) ||
  chat.listing.title.toLowerCase().includes(text);

/** The inbox, narrowed by role and by a name or listing search. */
export function useChats(filter: ChatFilter, search: string) {
  const query = useQuery({
    queryKey: queryKeys.chats,
    queryFn: chatService.getChats,
  });
  const text = search.trim().toLowerCase();
  // Only a pull shows the spinner; background refetches stay silent.
  const [isPulling, setIsPulling] = useState(false);

  const chats = useMemo(
    () =>
      (query.data ?? []).filter(
        chat =>
          (filter === 'all' || chat.role === filter) &&
          (!text || matches(chat, text)),
      ),
    [filter, query.data, text],
  );

  return {
    chats,
    hasAnyChats: (query.data?.length ?? 0) > 0,
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
    isPulling,
    pullToRefresh: () => {
      setIsPulling(true);
      query.refetch().finally(() => setIsPulling(false));
    },
  };
}
