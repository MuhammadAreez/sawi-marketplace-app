import { useMutation, useQueryClient } from '@tanstack/react-query';
import { listingService } from '../../services/listingService';
import { showToast } from '../../store/toastStore';
import { Listing, ListingInput } from '../../types/listing';
import { toApiError } from '../../utils/apiError';
import { queryKeys } from '../../utils/queryKeys';
import { useRefreshListings } from './useRefreshListings';

/** Posts a new listing, or saves edits when `listingId` is given. */
export function useSaveListing(listingId?: string) {
  const queryClient = useQueryClient();
  const refreshListings = useRefreshListings();
  const mutation = useMutation({
    mutationFn: (input: ListingInput) =>
      listingId
        ? listingService.update(listingId, input)
        : listingService.create(input),
    onSuccess: listing => {
      queryClient.setQueryData(queryKeys.listing(listing.id), listing);
      refreshListings();
      if (listingId) showToast('Listing updated');
    },
    onError: error => showToast(toApiError(error).message, 'error'),
  });

  return {
    save: (input: ListingInput, onSaved: (listing: Listing) => void) =>
      mutation.mutate(input, { onSuccess: onSaved }),
    isSaving: mutation.isPending,
  };
}
