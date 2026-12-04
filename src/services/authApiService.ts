import {
  ContactChange,
  LoginPayload,
  PasswordChange,
  CodePurpose,
  ResetPasswordPayload,
  Session,
  SignUpPayload,
  SocialProvider,
  User,
  VerifyOtpPayload,
} from '../types/auth';
import axiosInstance from '../utils/axiosInstance';

export type AuthService = {
  login: (payload: LoginPayload) => Promise<Session>;
  /**
   * Exchanges a Google or Apple identity token for a session. Creates the
   * account on first use; the provider has already verified the email.
   */
  signInWithProvider: (
    provider: SocialProvider,
    idToken: string,
  ) => Promise<Session>;
  signUp: (payload: SignUpPayload) => Promise<void>;
  verifySignUp: (payload: VerifyOtpPayload) => Promise<Session>;
  requestPasswordReset: (email: string) => Promise<void>;
  verifyResetCode: (
    payload: VerifyOtpPayload,
  ) => Promise<{ resetToken: string }>;
  resetPassword: (payload: ResetPasswordPayload) => Promise<void>;
  resendCode: (email: string, purpose: CodePurpose) => Promise<void>;
  changePassword: (change: PasswordChange) => Promise<void>;
  /** Sends a code to the new email; the change applies once it is verified. */
  requestContactChange: (change: ContactChange) => Promise<void>;
  verifyContactChange: (code: string) => Promise<User>;
  signOut: () => Promise<void>;
  deleteAccount: (password: string) => Promise<void>;
};

export const authApiService: AuthService = {
  login: async payload =>
    (await axiosInstance.post<Session>('/auth/login', payload)).data,
  signInWithProvider: async (provider, idToken) =>
    (await axiosInstance.post<Session>('/auth/social', { provider, idToken }))
      .data,
  signUp: async payload => {
    await axiosInstance.post('/auth/register', payload);
  },
  verifySignUp: async payload =>
    (await axiosInstance.post<Session>('/auth/verify-email', payload)).data,
  requestPasswordReset: async email => {
    await axiosInstance.post('/auth/forgot-password', { email });
  },
  verifyResetCode: async payload =>
    (
      await axiosInstance.post<{ resetToken: string }>(
        '/auth/verify-reset-code',
        payload,
      )
    ).data,
  resetPassword: async payload => {
    await axiosInstance.post('/auth/reset-password', payload);
  },
  resendCode: async (email, purpose) => {
    await axiosInstance.post('/auth/resend-code', { email, purpose });
  },
  changePassword: async change => {
    await axiosInstance.post('/me/password', change);
  },
  requestContactChange: async change => {
    await axiosInstance.post('/me/contact', change);
  },
  verifyContactChange: async code =>
    (await axiosInstance.post<User>('/me/contact/verify', { code })).data,
  signOut: async () => {
    await axiosInstance.post('/auth/logout');
  },
  deleteAccount: async password => {
    await axiosInstance.delete('/me', { data: { password } });
  },
};
