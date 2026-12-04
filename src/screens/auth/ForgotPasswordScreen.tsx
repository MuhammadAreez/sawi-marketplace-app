import React from 'react';
import { View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MailIcon } from '../../../assets/icons';
import { AuthScreenLayout } from '../../components/auth';
import { Button, FieldMessage, TextField } from '../../components/common';
import { useForgotPasswordForm } from '../../hooks/auth/useForgotPasswordForm';
import { AuthStackParamList } from '../../routes/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

export function ForgotPasswordScreen({ navigation }: Props) {
  const { bind, submit, isSubmitting, formError } = useForgotPasswordForm(
    email =>
      navigation.navigate('OtpVerification', { email, purpose: 'reset' }),
  );

  return (
    <AuthScreenLayout
      title="Reset Your Password"
      subtitle="Enter the email associated with your account, we’ll send an email with instructions"
    >
      <View className="gap-6">
        <TextField
          label="Email"
          placeholder="JohnDoe@gmail.com"
          icon={<MailIcon width={16.125} height={13.875} />}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="send"
          onSubmitEditing={submit}
          {...bind('email')}
        />
        {formError ? <FieldMessage message={formError} /> : null}
        <Button label="Send Code" onPress={submit} isLoading={isSubmitting} />
      </View>
    </AuthScreenLayout>
  );
}

export default ForgotPasswordScreen;
