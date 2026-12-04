import { SHARE_BASE_URL } from '../src/config/env';
import { listingUrl, shareAppUrls } from '../src/utils/share';

describe('listingUrl', () => {
  it('points at the public listing page', () => {
    expect(listingUrl('listing-clock')).toBe(
      `${SHARE_BASE_URL}/listings/listing-clock`,
    );
  });
});

describe('shareAppUrls', () => {
  const url = 'https://sawi.ae/listings/1';

  it.each(['twitter', 'messenger', 'whatsapp'] as const)(
    'gives %s an app deep link then a web fallback',
    app => {
      const [deepLink, fallback] = shareAppUrls(app, 'Clock on SAWI', url);
      expect(deepLink).not.toMatch(/^https:/);
      expect(fallback).toMatch(/^https:/);
    },
  );

  it('encodes the message so it survives the URL', () => {
    const [deepLink] = shareAppUrls('whatsapp', 'Clock & Co', url);
    expect(deepLink).toContain(encodeURIComponent(`Clock & Co ${url}`));
  });
});
