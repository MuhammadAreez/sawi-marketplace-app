import { ContactChange, Session } from '../types/auth';
import { useAuthStore } from '../store/authStore';
import { ApiError } from '../utils/apiError';
import { AuthService } from './authApiService';
import { mockDelay, MOCK_USER_ID } from './mockUtils';

const MOCK_LATENCY_MS = 600;
const MOCK_CODE = '12345';

const wait = () => mockDelay(MOCK_LATENCY_MS);

const mockSession = (email: string, fullName = 'SAWI User'): Session => ({
  accessToken: 'mock-access-token',
  refreshToken: 'mock-refresh-token',
  user: { id: MOCK_USER_ID, fullName, email, phone: '' },
});

const assertCode = (code: string) => {
  if (code !== MOCK_CODE) {
    throw new ApiError('The code you entered is incorrect.', 'client', 400);
  }
};

let pendingContact: ContactChange | null = null;

export const authMockService: AuthService = {
  login: async ({ email }) => {
    await wait();
    return mockSession(email);
  },
  signInWithProvider: async provider => {
    await wait();
    return mockSession(
      `you@${provider === 'google' ? 'gmail.com' : 'icloud.com'}`,
    );
  },
  signUp: async () => {
    await wait();
  },
  verifySignUp: async ({ email, code }) => {
    await wait();
    assertCode(code);
    return mockSession(email);
  },
  requestPasswordReset: async () => {
    await wait();
  },
  verifyResetCode: async ({ code }) => {
    await wait();
    assertCode(code);
    return { resetToken: 'mock-reset-token' };
  },
  resetPassword: async () => {
    await wait();
  },
  resendCode: async () => {
    await wait();
  },
  changePassword: async () => {
    await wait();
  },
  requestContactChange: async change => {
    await wait();
    pendingContact = change;
  },
  verifyContactChange: async code => {
    await wait();
    assertCode(code);
    const user = useAuthStore.getState().session?.user;
    if (!user || !pendingContact) {
      throw new ApiError(
        'Your code has expired. Request a new one.',
        'client',
        400,
      );
    }
    const updated = { ...user, ...pendingContact };
    pendingContact = null;
    return updated;
  },
  signOut: async () => {
    await wait();
  },
  deleteAccount: async () => {
    await wait();
  },
};
