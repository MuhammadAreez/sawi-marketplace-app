import { useMutation } from '@tanstack/react-query';
import { listingService } from '../../services/listingService';
import { showToast } from '../../store/toastStore';
import { Listing } from '../../types/listing';
import { toApiError } from '../../utils/apiError';
import { useRefreshListings } from './useRefreshListings';

const showError = (error: unknown) =>
  showToast(toApiError(error).message, 'error');

/** Owner and buyer actions on a listing; changes refresh every listing list. */
export function useListingActions(listing: Listing) {
  const refreshFeed = useRefreshListings();

  const favorite = useMutation({
    mutationFn: (isFavorite: boolean) =>
      listingService.setFavorite(listing.id, isFavorite),
    onSuccess: (_data, isFavorite) => {
      refreshFeed();
      showToast(isFavorite ? 'Added to favorites' : 'Removed from favorites');
    },
    onError: showError,
  });

  const report = useMutation({
    mutationFn: (reasonId: string) =>
      listingService.report({ targetId: listing.id, reasonId }),
    onSuccess: () => showToast("Thanks for reporting. We'll review it."),
    onError: showError,
  });

  const remove = useMutation({
    mutationFn: () => listingService.remove(listing.id),
    onSuccess: () => {
      refreshFeed();
      showToast('Listing deleted');
    },
    onError: showError,
  });

  return {
    toggleFavorite: () => favorite.mutate(!listing.isFavorite),
    report: (reasonId: string, onReported?: () => void) =>
      report.mutate(reasonId, { onSuccess: onReported }),
    isReporting: report.isPending,
    remove: (onRemoved?: () => void) =>
      remove.mutate(undefined, { onSuccess: onRemoved }),
    isRemoving: remove.isPending,
  };
}
