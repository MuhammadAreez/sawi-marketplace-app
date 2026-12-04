import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRef } from 'react';
import { chatService } from '../../services/chatService';
import { ChatMessage, OutgoingMessage } from '../../types/chat';
import { LocalFile } from '../../types/listing';
import { queryKeys } from '../../utils/queryKeys';
import { useCurrentUserId } from '../profile/useProfile';

type Delivery = { localId: string; outgoing: OutgoingMessage };

/**
 * Shows each message straight away as `sending`, swaps in the server copy on
 * success and marks it `failed` otherwise, so the bubble can offer a retry.
 * `onSent` runs after each delivered message.
 */
export function useSendMessage(chatId: string, onSent?: () => void) {
  const queryClient = useQueryClient();
  const userId = useCurrentUserId() ?? '';
  const pending = useRef(new Map<string, OutgoingMessage>());
  const key = queryKeys.messages(chatId);

  const update = (
    localId: string,
    change: (message: ChatMessage) => ChatMessage,
  ) =>
    queryClient.setQueryData<ChatMessage[]>(key, current =>
      current?.map(message =>
        message.id === localId ? change(message) : message,
      ),
    );

  const { mutate } = useMutation({
    mutationFn: ({ outgoing }: Delivery) =>
      chatService.sendMessage(chatId, outgoing),
    onSuccess: (sent, { localId }) => {
      pending.current.delete(localId);
      update(localId, () => sent);
      queryClient.invalidateQueries({ queryKey: queryKeys.chats, exact: true });
      onSent?.();
    },
    onError: (_error, { localId }) =>
      update(localId, message => ({ ...message, status: 'failed' })),
  });

  const send = (outgoing: OutgoingMessage) => {
    const localId = `local-${Date.now()}`;
    pending.current.set(localId, outgoing);
    queryClient.setQueryData<ChatMessage[]>(key, current => [
      ...(current ?? []),
      {
        id: localId,
        chatId,
        senderId: userId,
        text: outgoing.text,
        photo: outgoing.photo ? { uri: outgoing.photo.uri } : undefined,
        createdAt: new Date().toISOString(),
        status: 'sending',
      },
    ]);
    mutate({ localId, outgoing });
  };

  return {
    sendText: (text: string) => send({ text: text.trim() }),
    sendPhoto: (photo: LocalFile) => send({ text: '', photo }),
    retry: (localId: string) => {
      const outgoing = pending.current.get(localId);
      if (!outgoing) return;
      update(localId, message => ({ ...message, status: 'sending' }));
      mutate({ localId, outgoing });
    },
  };
}
