import { useMutation, useQueryClient } from '@tanstack/react-query';
import { profileService } from '../../services/profileService';
import { showToast } from '../../store/toastStore';
import { LocalFile } from '../../types/listing';
import { ProfileUpdate } from '../../types/profile';
import { toApiError } from '../../utils/apiError';
import { queryKeys } from '../../utils/queryKeys';

const showError = (error: unknown) =>
  showToast(toApiError(error).message, 'error');

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (update: ProfileUpdate) => profileService.updateProfile(update),
    onSuccess: profile => {
      queryClient.setQueryData(queryKeys.profile(profile.id), profile);
      showToast('Profile updated');
    },
    onError: showError,
  });

  return {
    save: (update: ProfileUpdate, onSaved?: () => void) =>
      mutation.mutate(update, { onSuccess: onSaved }),
    isSaving: mutation.isPending,
  };
}

export function useUpdateAvatar() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (file: LocalFile) => profileService.updateAvatar(file),
    onSuccess: profile => {
      queryClient.setQueryData(queryKeys.profile(profile.id), profile);
      showToast('Profile photo updated');
    },
    onError: showError,
  });

  return {
    upload: (file: LocalFile) => mutation.mutate(file),
    isUploading: mutation.isPending,
  };
}

/** Blocking hides each other's listings and chats, so every list refreshes. */
function useBlockMutation(
  userId: string,
  request: (userId: string) => Promise<void>,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => request(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.feedAll });
      queryClient.invalidateQueries({ queryKey: queryKeys.searchAll });
      queryClient.invalidateQueries({ queryKey: queryKeys.catalogCounts });
      queryClient.invalidateQueries({ queryKey: queryKeys.chats });
      queryClient.invalidateQueries({ queryKey: queryKeys.blockedUsers });
    },
    onError: showError,
  });
}

export function useBlockUser(userId: string) {
  const mutation = useBlockMutation(userId, profileService.blockUser);
  return {
    block: (onBlocked?: () => void) =>
      mutation.mutate(undefined, { onSuccess: onBlocked }),
    isBlocking: mutation.isPending,
    isBlocked: mutation.isSuccess,
  };
}

export function useUnblockUser(userId: string) {
  const mutation = useBlockMutation(userId, profileService.unblockUser);
  return {
    unblock: () => mutation.mutate(),
    isUnblocking: mutation.isPending,
  };
}
