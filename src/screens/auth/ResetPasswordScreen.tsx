import React, { useRef } from 'react';
import { TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LockIcon } from '../../../assets/icons';
import { AuthScreenLayout } from '../../components/auth';
import { Button, FieldMessage, TextField } from '../../components/common';
import { useResetPasswordForm } from '../../hooks/auth/useResetPasswordForm';
import { AuthStackParamList } from '../../routes/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'ResetPassword'>;

export function ResetPasswordScreen({ navigation, route }: Props) {
  const { bind, submit, isSubmitting, formError } = useResetPasswordForm(
    route.params.resetToken,
    () => navigation.replace('PasswordResetSuccess'),
  );
  const confirmRef = useRef<TextInput>(null);

  return (
    <AuthScreenLayout
      title="Reset Password"
      subtitle="Enter your new password below."
    >
      <View className="gap-6">
        <TextField
          label="New Password"
          placeholder="*******************"
          icon={<LockIcon width={18} height={18} />}
          isPassword
          autoComplete="new-password"
          textContentType="newPassword"
          returnKeyType="next"
          onSubmitEditing={() => confirmRef.current?.focus()}
          {...bind('password')}
        />
        <TextField
          ref={confirmRef}
          label="Re-enter Password"
          placeholder="*******************"
          icon={<LockIcon width={18} height={18} />}
          isPassword
          autoComplete="new-password"
          textContentType="newPassword"
          returnKeyType="done"
          onSubmitEditing={submit}
          {...bind('confirmPassword')}
        />
        {formError ? <FieldMessage message={formError} /> : null}
        <Button label="Confirm" onPress={submit} isLoading={isSubmitting} />
      </View>
    </AuthScreenLayout>
  );
}

export default ResetPasswordScreen;
