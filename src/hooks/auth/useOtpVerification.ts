import { authService } from '../../services/authService';
import { useAuthStore } from '../../store/authStore';
import { OtpPurpose } from '../../types/auth';
import { useCodeVerification } from '../common/useCodeVerification';

type Options = {
  email: string;
  purpose: OtpPurpose;
  onResetCodeVerified: (resetToken: string) => void;
};

export function useOtpVerification({
  email,
  purpose,
  onResetCodeVerified,
}: Options) {
  const setSession = useAuthStore(s => s.setSession);

  return useCodeVerification({
    verify: async code => {
      if (purpose === 'signup') {
        setSession(await authService.verifySignUp({ email, code }), true);
        return;
      }
      const { resetToken } = await authService.verifyResetCode({ email, code });
      onResetCodeVerified(resetToken);
    },
    resend: () => authService.resendCode(email, purpose),
  });
}
