import { ListingCondition } from '../types/listing';

export const CONDITIONS: { id: ListingCondition; label: string }[] = [
  { id: 'used', label: 'Used' },
  { id: 'new', label: 'New' },
];

export const CONDITION_LABEL: Record<ListingCondition, string> = {
  used: 'Used',
  new: 'New',
};

/** Listings in this category ask for make, model, year and mileage. */
export const CAR_CATEGORY_ID = 'cars';

export const MAX_PHOTOS = 15;
export const MAX_VIDEOS = 1;
export const MAX_VIDEO_SECONDS = 60;
export const TITLE_MAX_LENGTH = 70;
export const DESCRIPTION_MAX_LENGTH = 200;
export const PRICE_MAX_DIGITS = 9;
export const OLDEST_CAR_YEAR = 1950;
