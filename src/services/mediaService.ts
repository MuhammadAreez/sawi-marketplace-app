import {
  Asset,
  ImageLibraryOptions,
  ImagePickerResponse,
  launchImageLibrary,
} from 'react-native-image-picker';
import { ListingMedia, ListingVideo } from '../types/listing';

const PHOTO_MAX_SIDE = 2048;
const PHOTO_QUALITY = 0.8;

/** Carries a message that can be shown to the user as is. */
export class MediaError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MediaError';
  }
}

const pick = async (options: ImageLibraryOptions): Promise<Asset[]> => {
  let response: ImagePickerResponse;
  try {
    response = await launchImageLibrary(options);
  } catch {
    throw new MediaError("We couldn't open your photos. Please try again.");
  }
  if (response.didCancel) return [];
  if (response.errorCode === 'permission') {
    throw new MediaError('Allow photo access in Settings to add media.');
  }
  if (response.errorCode) {
    throw new MediaError("We couldn't open your photos. Please try again.");
  }
  return (response.assets ?? []).filter(asset => Boolean(asset.uri));
};

const toMedia = (asset: Asset, fallbackType: string): ListingMedia => {
  const uri = asset.uri as string;
  return {
    id: asset.id ?? uri,
    source: { uri },
    file: {
      uri,
      name: asset.fileName ?? uri.split('/').pop() ?? 'upload',
      type: asset.type ?? fallbackType,
    },
  };
};

export const mediaService = {
  /** Opens the system photo picker; resolves to an empty list when cancelled. */
  pickPhotos: async (limit: number): Promise<ListingMedia[]> => {
    const assets = await pick({
      mediaType: 'photo',
      selectionLimit: limit,
      maxWidth: PHOTO_MAX_SIDE,
      maxHeight: PHOTO_MAX_SIDE,
      quality: PHOTO_QUALITY,
    });
    return assets.slice(0, limit).map(asset => toMedia(asset, 'image/jpeg'));
  },
  /** Resolves to null when cancelled; rejects videos longer than `maxSeconds`. */
  pickVideo: async (maxSeconds: number): Promise<ListingVideo | null> => {
    const [asset] = await pick({
      mediaType: 'video',
      selectionLimit: 1,
      formatAsMp4: true,
    });
    if (!asset) return null;
    const durationSeconds = Math.round(asset.duration ?? 0);
    if (durationSeconds > maxSeconds) {
      throw new MediaError(`Videos can be up to ${maxSeconds} seconds long.`);
    }
    return { ...toMedia(asset, 'video/mp4'), durationSeconds };
  },
};
