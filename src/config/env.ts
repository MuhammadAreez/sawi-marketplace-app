import {
  API_BASE_URL as RAW_API_BASE_URL,
  GOOGLE_PLACES_API_KEY as RAW_GOOGLE_PLACES_API_KEY,
  SHARE_BASE_URL as RAW_SHARE_BASE_URL,
  SUPPORT_EMAIL as RAW_SUPPORT_EMAIL,
  USE_MOCK_API as RAW_USE_MOCK_API,
} from '@env';

type AppEnv = 'development' | 'production';

const required = (name: string, value: string | undefined): string => {
  if (!value) {
    throw new Error(
      `Missing required env var ${name}. Copy .env.example to .env and fill it in.`,
    );
  }
  return value;
};

export const APP_ENV: AppEnv = __DEV__ ? 'development' : 'production';

export const API_BASE_URL = required('API_BASE_URL', RAW_API_BASE_URL);

/** Public web origin that shared listing links point at. */
export const SHARE_BASE_URL = required('SHARE_BASE_URL', RAW_SHARE_BASE_URL);

/** Where Help & Contact Us sends people. */
export const SUPPORT_EMAIL = required('SUPPORT_EMAIL', RAW_SUPPORT_EMAIL);

export const GOOGLE_PLACES_API_KEY = RAW_GOOGLE_PLACES_API_KEY ?? '';

/** Mock API responses are only ever allowed in development builds. */
export const USE_MOCK_API = __DEV__ && RAW_USE_MOCK_API === 'true';
