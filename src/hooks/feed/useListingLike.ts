import { useMutation } from '@tanstack/react-query';
import { listingService } from '../../services/listingService';
import { useLikeStore } from '../../store/likeStore';
import { Listing } from '../../types/listing';

export function useListingLike(listing: Listing) {
  const override = useLikeStore(s => s.overrides[listing.id]);
  const setLiked = useLikeStore(s => s.setLiked);
  const clear = useLikeStore(s => s.clear);

  const isLiked = override ?? listing.isLiked;
  const likeCount =
    listing.likeCount + Number(isLiked) - Number(listing.isLiked);

  const mutation = useMutation({
    mutationFn: (liked: boolean) => listingService.setLiked(listing.id, liked),
    onError: () => clear(listing.id),
  });

  const toggle = () => {
    const next = !isLiked;
    setLiked(listing.id, next);
    mutation.mutate(next);
  };

  return { isLiked, likeCount, toggle };
}
