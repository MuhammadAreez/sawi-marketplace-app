import { useMediaPicker } from '../media/useMediaPicker';
import { useUpdateAvatar } from './useProfileActions';

/** Picks one photo from the library and uploads it as the signed-in user's avatar. */
export function useChangeAvatar() {
  const { upload, isUploading } = useUpdateAvatar();
  const { pickPhotos, isPicking } = useMediaPicker();

  return {
    changePhoto: () =>
      pickPhotos(1, ([photo]) => {
        if (photo.file) upload(photo.file);
      }),
    isChangingPhoto: isPicking || isUploading,
  };
}
