const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9]{7,15}$/;

export const PASSWORD_MIN_LENGTH = 8;
export const OTP_LENGTH = 5;

export type Validator = (value: string) => string | undefined;

export const required =
  (message: string): Validator =>
  value =>
    value.trim() ? undefined : message;

export const validateEmail: Validator = value => {
  if (!value.trim()) return 'Email is required';
  if (!EMAIL_PATTERN.test(value.trim())) return 'Enter a valid email address';
  return undefined;
};

export const validatePhone: Validator = value => {
  const digits = value.replace(/[\s-]/g, '');
  if (!digits) return 'Phone number is required';
  if (!PHONE_PATTERN.test(digits)) return 'Enter a valid phone number';
  return undefined;
};

export const validateNewPassword: Validator = value => {
  if (!value) return 'Password is required';
  if (value.length < PASSWORD_MIN_LENGTH) {
    return `Use at least ${PASSWORD_MIN_LENGTH} characters`;
  }
  if (!/[0-9]/.test(value)) return 'Include at least one number';
  return undefined;
};

export const validateOtp: Validator = value =>
  value.length === OTP_LENGTH
    ? undefined
    : `Enter the ${OTP_LENGTH}-digit code`;

/** Strips everything but digits, for numeric fields typed with any keyboard. */
export const digitsOnly = (value: string) => value.replace(/\D/g, '');

export const validatePrice: Validator = value => {
  if (!value) return 'Price is required';
  if (Number(value) <= 0) return 'Enter a price above 0';
  return undefined;
};

export const validateCarYear = (
  value: string,
  oldestYear: number,
  latestYear = new Date().getFullYear() + 1,
) => {
  if (!value) return 'Year is required';
  const year = Number(value);
  if (value.length !== 4 || year < oldestYear || year > latestYear) {
    return `Enter a year between ${oldestYear} and ${latestYear}`;
  }
  return undefined;
};
