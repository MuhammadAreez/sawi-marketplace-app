import React from 'react';
import { View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AuthScreenLayout,
  OtpInput,
  ResendCodePrompt,
} from '../../components/auth';
import { Button, FieldMessage } from '../../components/common';
import { useOtpVerification } from '../../hooks/auth/useOtpVerification';
import { AuthStackParamList } from '../../routes/types';
import { maskEmail } from '../../utils/format';

type Props = NativeStackScreenProps<AuthStackParamList, 'OtpVerification'>;

export function OtpVerificationScreen({ navigation, route }: Props) {
  const { email, purpose } = route.params;
  const {
    code,
    changeCode,
    codeError,
    submit,
    isSubmitting,
    secondsLeft,
    canResend,
    resendCode,
    formError,
  } = useOtpVerification({
    email,
    purpose,
    onResetCodeVerified: resetToken =>
      navigation.navigate('ResetPassword', { resetToken }),
  });
  const error = codeError ?? formError;

  return (
    <AuthScreenLayout
      title="OTP Verification"
      subtitle={`We have sent a verification code on your email address ${maskEmail(
        email,
      )}`}
    >
      <View className="gap-6">
        <View className="gap-1.5">
          <OtpInput value={code} onChange={changeCode} hasError={!!error} />
          {error ? <FieldMessage message={error} /> : null}
        </View>
        <View className="items-center gap-3.5">
          <ResendCodePrompt
            secondsLeft={secondsLeft}
            canResend={canResend}
            onResend={resendCode}
          />
          <Button label="Confirm" onPress={submit} isLoading={isSubmitting} />
        </View>
      </View>
    </AuthScreenLayout>
  );
}

export default OtpVerificationScreen;
