export type User = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
};

export type Session = {
  accessToken: string;
  refreshToken: string;
  user: User;
};

export type OtpPurpose = 'signup' | 'reset';

export type SocialProvider = 'google' | 'apple';

/** Every flow that emails a one-time code, including signed-in contact changes. */
export type CodePurpose = OtpPurpose | 'contactChange';

export type LoginPayload = { email: string; password: string };

export type SignUpPayload = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
};

export type VerifyOtpPayload = { email: string; code: string };

export type ResetPasswordPayload = { resetToken: string; password: string };

export type ContactChange = { email: string; phone: string };

export type PasswordChange = { currentPassword: string; newPassword: string };
