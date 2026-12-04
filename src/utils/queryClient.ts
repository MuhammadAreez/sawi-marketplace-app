import { QueryClient } from '@tanstack/react-query';
import { ApiError } from './apiError';

const MAX_RETRIES = 1;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        if (
          error instanceof ApiError &&
          (error.code === 'client' || error.code === 'unauthorized')
        ) {
          return false;
        }
        return failureCount < MAX_RETRIES;
      },
    },
  },
});

export default queryClient;
