import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { toApiError } from '../../utils/apiError';
import { validateOtp } from '../../utils/validation';
import { useCountdown } from './useCountdown';

const RESEND_COOLDOWN_SECONDS = 45;

type Options = {
  verify: (code: string) => Promise<void>;
  resend: () => Promise<void>;
};

/** Code entry with validation, submit, and a resend cooldown. */
export function useCodeVerification({ verify, resend }: Options) {
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string>();
  const countdown = useCountdown(RESEND_COOLDOWN_SECONDS);

  const verifyMutation = useMutation({ mutationFn: verify });
  const resendMutation = useMutation({
    mutationFn: resend,
    onSuccess: () => {
      countdown.restart();
      setCode('');
      verifyMutation.reset();
    },
  });

  const changeCode = (value: string) => {
    setCode(value);
    setCodeError(undefined);
    verifyMutation.reset();
  };

  const submit = () => {
    const message = validateOtp(code);
    setCodeError(message);
    if (!message) verifyMutation.mutate(code);
  };

  const apiError = verifyMutation.error ?? resendMutation.error;

  return {
    code,
    changeCode,
    codeError,
    submit,
    isSubmitting: verifyMutation.isPending,
    secondsLeft: countdown.secondsLeft,
    canResend: !countdown.isRunning && !resendMutation.isPending,
    resendCode: () => resendMutation.mutate(),
    formError: apiError ? toApiError(apiError).message : undefined,
  };
}
