import React, { useState } from 'react';
import { View } from 'react-native';
import { LockIcon } from '../../../assets/icons';
import {
  Button,
  ConfirmDialog,
  PASSWORD_PLACEHOLDER,
  TextField,
} from '../../components/common';
import { DangerNotice, SettingsLayout } from '../../components/settings';
import { useDeleteAccount } from '../../hooks/settings/useAccountActions';
import { ProfileStackScreenProps } from '../../routes/types';
import { useAuthStore } from '../../store/authStore';

type Props = ProfileStackScreenProps<'DeleteAccount'>;

const CONSEQUENCES = [
  'Your profile and all active listings are removed',
  'Your chats and saved items are deleted',
  'Reviews you wrote stay, shown as "Deleted user"',
];

export function DeleteAccountScreen({ navigation }: Props) {
  const name = useAuthStore(s => s.session?.user.fullName);
  const { deleteAccount, isDeleting, finishDeletion } = useDeleteAccount();
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string>();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  const requestDelete = () => {
    if (!password) {
      setPasswordError('Enter your password to continue');
      return;
    }
    setIsConfirming(true);
  };

  return (
    <SettingsLayout
      title="Delete Account"
      onBack={navigation.goBack}
      footer={
        <View className="gap-5 pb-5">
          <Button label="Delete My Account" onPress={requestDelete} />
          <Button
            variant="outline"
            label="Keep My Account"
            onPress={navigation.goBack}
          />
        </View>
      }
    >
      <TextField
        label="Enter your password to confirm"
        isRequired
        isPassword
        icon={<LockIcon width={18} height={18} />}
        placeholder={PASSWORD_PLACEHOLDER}
        autoComplete="current-password"
        textContentType="password"
        value={password}
        error={passwordError}
        onChangeText={value => {
          setPassword(value);
          setPasswordError(undefined);
        }}
      />
      <View className="pt-5">
        <DangerNotice
          title="The Following Actions Will Take Place"
          items={CONSEQUENCES}
        />
      </View>
      <ConfirmDialog
        visible={isConfirming}
        title="Delete Account Permanently?"
        message={`${
          name ?? 'Your account'
        } and all your data will be deleted. This action can't be reversed.`}
        confirmLabel="Yes, Delete"
        isConfirming={isDeleting}
        onConfirm={() =>
          deleteAccount(password, () => {
            setIsDeleted(true);
            setIsConfirming(false);
          })
        }
        onCancel={() => setIsConfirming(false)}
        onHidden={isDeleted ? finishDeletion : undefined}
      />
    </SettingsLayout>
  );
}

export default DeleteAccountScreen;
