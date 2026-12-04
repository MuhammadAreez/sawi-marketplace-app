import { useMutation, useQueryClient } from '@tanstack/react-query';
import { chatService } from '../../services/chatService';
import { showToast } from '../../store/toastStore';
import { Chat, DealReview } from '../../types/chat';
import { toApiError } from '../../utils/apiError';
import { queryKeys } from '../../utils/queryKeys';
import { useRefreshListings } from '../listing/useRefreshListings';

const showError = (error: unknown) =>
  showToast(toApiError(error).message, 'error');

export function useChatActions(chat: Chat) {
  const queryClient = useQueryClient();
  const refreshListings = useRefreshListings();
  const refreshChat = () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.chats, exact: true });
    queryClient.invalidateQueries({ queryKey: queryKeys.chat(chat.id) });
  };

  const remove = useMutation({
    mutationFn: () => chatService.deleteChat(chat.id),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: queryKeys.chat(chat.id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.chats, exact: true });
      showToast('Chat deleted');
    },
    onError: showError,
  });

  const dismissReview = useMutation({
    mutationFn: () => chatService.dismissReview(chat.id),
    onMutate: () =>
      queryClient.setQueryData<Chat>(queryKeys.chat(chat.id), current =>
        current ? { ...current, canReview: false } : current,
      ),
    onError: error => {
      showError(error);
      refreshChat();
    },
  });

  const decline = useMutation({
    mutationFn: () => chatService.declinePurchase(chat.id),
    onSuccess: () => {
      refreshChat();
      refreshListings();
      showToast(`We've let ${chat.other.name} know`);
    },
    onError: showError,
  });

  return {
    remove: (onRemoved: () => void) =>
      remove.mutate(undefined, { onSuccess: onRemoved }),
    isRemoving: remove.isPending,
    dismissReview: () => dismissReview.mutate(),
    declinePurchase: (onDeclined: () => void) =>
      decline.mutate(undefined, { onSuccess: onDeclined }),
    isDeclining: decline.isPending,
  };
}

export function useSubmitReview(chat: Chat) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (review: DealReview) =>
      chatService.submitReview(chat.id, review),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.chats });
      queryClient.invalidateQueries({
        queryKey: queryKeys.profile(chat.other.id),
      });
    },
    onError: showError,
  });

  return {
    submit: (review: DealReview, onSubmitted: () => void) =>
      mutation.mutate(review, { onSuccess: onSubmitted }),
    isSubmitting: mutation.isPending,
  };
}
