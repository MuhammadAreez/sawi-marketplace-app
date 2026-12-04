import { USE_MOCK_API } from '../config/env';
import { SocialProvider } from '../types/auth';
import { ApiError } from '../utils/apiError';

const PROVIDER_NAME: Record<SocialProvider, string> = {
  google: 'Google',
  apple: 'Apple',
};

/**
 * Gets an identity token from Google or Apple for `authService` to exchange
 * for a session. This is the only place the provider SDKs plug in; until
 * their client IDs are configured, mock builds use a stand-in token so the
 * buttons sign in, and real builds explain that the option isn't ready.
 */
export const socialAuthService = {
  getIdToken: async (provider: SocialProvider): Promise<string> => {
    if (USE_MOCK_API) return `mock-${provider}-id-token`;
    throw new ApiError(
      `Sign in with ${PROVIDER_NAME[provider]} isn't available yet. Please use your email.`,
      'client',
    );
  },
};
