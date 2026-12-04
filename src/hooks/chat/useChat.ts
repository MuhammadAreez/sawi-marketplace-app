import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { chatService } from '../../services/chatService';
import { Chat } from '../../types/chat';
import { queryKeys } from '../../utils/queryKeys';

export function useChat(chatId: string) {
  const query = useQuery({
    queryKey: queryKeys.chat(chatId),
    queryFn: () => chatService.getChat(chatId),
  });
  return {
    chat: query.data,
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
  };
}

/** Finds or starts the signed-in buyer's chat about a listing. */
export function useListingChat(listingId: string | null) {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: queryKeys.listingChat(listingId ?? ''),
    queryFn: async () => {
      const chat = await chatService.openListingChat(listingId ?? '');
      queryClient.setQueryData<Chat>(queryKeys.chat(chat.id), chat);
      return chat;
    },
    enabled: listingId !== null,
  });
  return {
    chatId: query.data?.id,
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
  };
}

export function useChatMessages(chatId: string) {
  const query = useQuery({
    queryKey: queryKeys.messages(chatId),
    queryFn: () => chatService.getMessages(chatId),
  });
  return {
    messages: query.data ?? [],
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
  };
}

/** Clears the unread badge once the chat is open and has unread messages. */
export function useMarkChatRead(chat: Chat) {
  const queryClient = useQueryClient();
  // A failed read receipt only leaves the badge up; the next visit retries it.
  const { mutate } = useMutation({
    mutationFn: () => chatService.markRead(chat.id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.chats, exact: true }),
  });
  const hasUnread = chat.unreadCount > 0;

  useEffect(() => {
    if (hasUnread) mutate();
  }, [hasUnread, mutate]);
}
