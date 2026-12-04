import { useState } from 'react';
import { MediaError, mediaService } from '../../services/mediaService';
import { showToast } from '../../store/toastStore';
import { ListingMedia, ListingVideo } from '../../types/listing';

const GENERIC_MESSAGE = "We couldn't add that file. Please try another one.";

/** Opens the system picker and reports failures as toasts; cancelling is silent. */
export function useMediaPicker() {
  const [isPicking, setIsPicking] = useState(false);

  const run = async <T>(
    pick: () => Promise<T | null>,
    onPicked: (result: T) => void,
  ) => {
    if (isPicking) return;
    setIsPicking(true);
    try {
      const result = await pick();
      if (result) onPicked(result);
    } catch (error) {
      showToast(
        error instanceof MediaError ? error.message : GENERIC_MESSAGE,
        'error',
      );
    } finally {
      setIsPicking(false);
    }
  };

  return {
    isPicking,
    pickPhotos: (limit: number, onPicked: (photos: ListingMedia[]) => void) =>
      run(async () => {
        const photos = await mediaService.pickPhotos(limit);
        return photos.length ? photos : null;
      }, onPicked),
    pickVideo: (maxSeconds: number, onPicked: (video: ListingVideo) => void) =>
      run(() => mediaService.pickVideo(maxSeconds), onPicked),
  };
}
