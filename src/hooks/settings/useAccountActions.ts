import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '../../services/authService';
import { useAuthStore } from '../../store/authStore';
import { showToast } from '../../store/toastStore';
import { toApiError } from '../../utils/apiError';

/**
 * Clears the session and every cached query. Call it only once any dialog
 * has closed: swapping the navigator under an open iOS modal leaves an
 * invisible modal behind that swallows every touch.
 */
function useEndSession() {
  const queryClient = useQueryClient();
  const clearSession = useAuthStore(s => s.signOut);
  return () => {
    clearSession();
    queryClient.clear();
  };
}

/** Signs out locally even if the server call fails, so a dead network never traps anyone. */
export function useSignOut() {
  const endSession = useEndSession();
  const mutation = useMutation({
    mutationFn: authService.signOut,
    onSettled: endSession,
  });
  return { signOut: () => mutation.mutate(), isSigningOut: mutation.isPending };
}

export function useDeleteAccount() {
  const endSession = useEndSession();
  const mutation = useMutation({
    mutationFn: authService.deleteAccount,
    onError: error => showToast(toApiError(error).message, 'error'),
  });
  return {
    deleteAccount: (password: string, onDeleted: () => void) =>
      mutation.mutate(password, { onSuccess: onDeleted }),
    isDeleting: mutation.isPending,
    /** Call once the confirmation has closed. */
    finishDeletion: () => {
      endSession();
      showToast('Your account has been deleted');
    },
  };
}
