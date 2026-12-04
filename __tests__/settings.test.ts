import { LEGAL_DOCUMENTS } from '../src/content/legal';
import { passwordRules } from '../src/hooks/settings/useChangePasswordForm';
import { formatLongDate } from '../src/utils/format';

const values = (newPassword: string, confirmPassword: string) => ({
  currentPassword: 'old',
  newPassword,
  confirmPassword,
});

describe('passwordRules', () => {
  it('starts with nothing met', () => {
    expect(passwordRules(values('', '')).map(rule => rule.isMet)).toEqual([
      false,
      false,
      false,
    ]);
  });

  it('ticks off length, number and match independently', () => {
    expect(
      passwordRules(values('secret12', 'secret1')).map(rule => rule.isMet),
    ).toEqual([true, true, false]);
    expect(
      passwordRules(values('secret12', 'secret12')).map(rule => rule.isMet),
    ).toEqual([true, true, true]);
  });
});

describe('legal documents', () => {
  it('shows the update date in full', () => {
    expect(formatLongDate(LEGAL_DOCUMENTS.privacy.updatedAt)).toBe(
      '1 October 2026',
    );
  });
});
