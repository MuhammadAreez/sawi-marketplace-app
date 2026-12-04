import React from 'react';
import { formatCountdown } from '../../utils/format';
import { Text } from '../common';

type Props = {
  secondsLeft: number;
  canResend: boolean;
  onResend: () => void;
};

export function ResendCodePrompt({ secondsLeft, canResend, onResend }: Props) {
  return (
    <Text variant="body2Medium" className="text-center leading-[24.22px]">
      {'Didn’t receive code? '}
      {canResend ? (
        <Text
          variant="body2Medium"
          accessibilityRole="link"
          onPress={onResend}
          tone="accent"
          className="leading-[24.22px] underline"
        >
          Resend
        </Text>
      ) : (
        <Text variant="body2Medium" tone="accent" className="leading-[24.22px]">
          {formatCountdown(secondsLeft)}
        </Text>
      )}
    </Text>
  );
}

export default ResendCodePrompt;
