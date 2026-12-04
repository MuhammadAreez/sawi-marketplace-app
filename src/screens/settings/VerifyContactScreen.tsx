import React from 'react';
import { View } from 'react-native';
import { OtpInput, ResendCodePrompt } from '../../components/auth';
import { Button, FieldMessage, Text } from '../../components/common';
import { SettingsLayout } from '../../components/settings';
import { useContactVerification } from '../../hooks/settings/useContactChange';
import { ProfileStackScreenProps } from '../../routes/types';
import { maskEmail } from '../../utils/format';

type Props = ProfileStackScreenProps<'VerifyContact'>;

/** Confirms a new email or phone with the code sent to the new email. */
export function VerifyContactScreen({ navigation, route }: Props) {
  const { email } = route.params;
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
  } = useContactVerification(email, () => navigation.popTo('Settings'));
  const error = codeError ?? formError;

  return (
    <SettingsLayout
      title="Verify Code"
      onBack={navigation.goBack}
      footer={
        <Button label="Confirm" isLoading={isSubmitting} onPress={submit} />
      }
    >
      <View className="gap-6">
        <Text variant="body2">
          {`We have sent a verification code to ${maskEmail(email)}`}
        </Text>
        <View className="gap-1.5">
          <OtpInput value={code} onChange={changeCode} hasError={!!error} />
          {error ? <FieldMessage message={error} /> : null}
        </View>
        <View className="items-center">
          <ResendCodePrompt
            secondsLeft={secondsLeft}
            canResend={canResend}
            onResend={resendCode}
          />
        </View>
      </View>
    </SettingsLayout>
  );
}

export default VerifyContactScreen;
