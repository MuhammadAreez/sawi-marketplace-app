import { useQuery } from '@tanstack/react-query';
import { profileService } from '../../services/profileService';
import { queryKeys } from '../../utils/queryKeys';

export function useBlockedUsers() {
  const query = useQuery({
    queryKey: queryKeys.blockedUsers,
    queryFn: profileService.getBlockedUsers,
  });
  return {
    users: query.data ?? [],
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
  };
}
