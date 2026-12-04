import { useQuery } from '@tanstack/react-query';
import { profileService } from '../../services/profileService';
import { useAuthStore } from '../../store/authStore';
import { ListingStatus } from '../../types/listing';
import { queryKeys } from '../../utils/queryKeys';

export function useCurrentUserId() {
  return useAuthStore(s => s.session?.user.id ?? null);
}

export function useProfile(userId: string) {
  const query = useQuery({
    queryKey: queryKeys.profile(userId),
    queryFn: () => profileService.getProfile(userId),
  });
  return {
    profile: query.data,
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
  };
}

export function useProfileListings(userId: string, status: ListingStatus) {
  const query = useQuery({
    queryKey: queryKeys.profileListings(userId, status),
    queryFn: () => profileService.getListings(userId, status),
  });
  return {
    listings: query.data ?? [],
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
  };
}

export function useReviews(userId: string) {
  const query = useQuery({
    queryKey: queryKeys.reviews(userId),
    queryFn: () => profileService.getReviews(userId),
  });
  return {
    reviews: query.data,
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
  };
}

/** Favorites belong to the signed-in user only. */
export function useFavorites() {
  const query = useQuery({
    queryKey: queryKeys.favorites,
    queryFn: profileService.getFavorites,
  });
  return {
    listings: query.data ?? [],
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
  };
}
