import { ImageSourcePropType } from 'react-native';

export type ListingCondition = 'new' | 'used';

/** `removed` means taken down by an admin; deleted listings disappear. */
export type ListingStatus = 'active' | 'sold' | 'removed';

export type Seller = {
  id: string;
  name: string;
  avatar: ImageSourcePropType;
  rating: number;
  reviewCount: number;
};

export type CarDetails = {
  make: string;
  model: string;
  year: number;
  mileageKm: number;
};

/** A file picked on this device that still has to be uploaded. */
export type LocalFile = { uri: string; name: string; type: string };

/** A photo or video in the listing form, either already uploaded or just picked. */
export type ListingMedia = {
  id: string;
  source: ImageSourcePropType;
  file?: LocalFile;
};

export type ListingVideo = ListingMedia & { durationSeconds: number };

export type Listing = {
  id: string;
  title: string;
  price: number;
  categoryId: string;
  subcategoryId: string | null;
  description: string;
  condition: ListingCondition;
  photos: ImageSourcePropType[];
  video?: ListingVideo;
  /** Present for listings in the cars category. */
  car?: CarDetails;
  areaName: string;
  createdAt: string;
  likeCount: number;
  isLiked: boolean;
  isFavorite: boolean;
  status: ListingStatus;
  /** Why an admin took the listing down, when `status` is `removed`. */
  removalReason?: string;
  commentCount: number;
  seller: Seller;
};

/** What the seller submits when posting or editing a listing. */
export type ListingInput = {
  categoryId: string;
  subcategoryId: string;
  title: string;
  price: number;
  condition: ListingCondition;
  areaName: string;
  description: string;
  photos: ListingMedia[];
  video: ListingVideo | null;
  car: CarDetails | null;
};

export type FeedPage = { items: Listing[]; nextCursor: string | null };

export type FeedQuery = {
  categoryId: string | null;
  areaId: string | null;
  cursor: string | null;
};
