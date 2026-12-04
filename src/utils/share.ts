import { SHARE_BASE_URL } from '../config/env';
import { Listing } from '../types/listing';

export type ShareApp = 'twitter' | 'messenger' | 'whatsapp';

export const listingUrl = (listingId: string) =>
  `${SHARE_BASE_URL}/listings/${listingId}`;

export const shareMessage = (listing: Listing) => `${listing.title} on SAWI`;

/**
 * Deep link into each app's compose screen, then a web fallback for when the
 * app is not installed.
 */
export const shareAppUrls = (
  app: ShareApp,
  text: string,
  url: string,
): [string, string] => {
  const message = encodeURIComponent(`${text} ${url}`);
  const link = encodeURIComponent(url);
  switch (app) {
    case 'twitter':
      return [
        `twitter://post?message=${message}`,
        `https://twitter.com/intent/tweet?text=${message}`,
      ];
    case 'messenger':
      return [
        `fb-messenger://share?link=${link}`,
        `https://www.facebook.com/dialog/send?link=${link}`,
      ];
    case 'whatsapp':
      return [
        `whatsapp://send?text=${message}`,
        `https://wa.me/?text=${message}`,
      ];
  }
};
