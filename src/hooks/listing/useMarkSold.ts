import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { chatService } from '../../services/chatService';
import { listingService } from '../../services/listingService';
import { showToast } from '../../store/toastStore';
import { toApiError } from '../../utils/apiError';
import { queryKeys } from '../../utils/queryKeys';
import { useRefreshListings } from './useRefreshListings';

/** The people who could have bought a listing, and marking it sold to one of them. */
export function useMarkSold(listingId: string) {
  const queryClient = useQueryClient();
  const refreshListings = useRefreshListings();
  const contacts = useQuery({
    queryKey: queryKeys.listingContacts(listingId),
    queryFn: () => chatService.getListingContacts(listingId),
  });

  const mutation = useMutation({
    mutationFn: (buyerId: string | null) =>
      listingService.markSold(listingId, buyerId),
    onSuccess: () => {
      refreshListings();
      queryClient.invalidateQueries({ queryKey: queryKeys.chats });
      queryClient.invalidateQueries({ queryKey: queryKeys.listing(listingId) });
    },
    onError: error => showToast(toApiError(error).message, 'error'),
  });

  return {
    contacts: contacts.data ?? [],
    isLoadingContacts: contacts.isPending,
    hasContactsError: contacts.isError,
    retryContacts: contacts.refetch,
    markSold: (buyerId: string | null, onSold: () => void) =>
      mutation.mutate(buyerId, { onSuccess: onSold }),
    isMarking: mutation.isPending,
  };
}
