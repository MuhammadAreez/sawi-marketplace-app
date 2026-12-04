import { useMutation } from '@tanstack/react-query';
import { authService } from '../../services/authService';
import { socialAuthService } from '../../services/socialAuthService';
import { useAuthStore } from '../../store/authStore';
import { SocialProvider } from '../../types/auth';
import { toApiError } from '../../utils/apiError';

/** Signs in (or up) with Google or Apple; no email code, the provider verified it. */
export function useSocialSignIn() {
  const setSession = useAuthStore(s => s.setSession);

  const mutation = useMutation({
    mutationFn: async (provider: SocialProvider) => {
      const idToken = await socialAuthService.getIdToken(provider);
      return authService.signInWithProvider(provider, idToken);
    },
    onSuccess: session => setSession(session, true),
  });

  return {
    signIn: (provider: SocialProvider) => mutation.mutate(provider),
    pendingProvider: mutation.isPending ? mutation.variables : null,
    error: mutation.error ? toApiError(mutation.error).message : undefined,
  };
}
