import React from 'react';
import { View } from 'react-native';
import { CheckCircleIcon, LockIcon } from '../../../assets/icons';
import {
  Button,
  PASSWORD_PLACEHOLDER,
  Text,
  TextField,
} from '../../components/common';
import { SettingsLayout } from '../../components/settings';
import { useChangePasswordForm } from '../../hooks/settings/useChangePasswordForm';
import { ProfileStackScreenProps } from '../../routes/types';
import { useTheme } from '../../theme';

type Props = ProfileStackScreenProps<'ChangePassword'>;

const lockIcon = <LockIcon width={18} height={18} />;

export function ChangePasswordScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { bind, rules, submit, isSaving } = useChangePasswordForm(
    navigation.goBack,
  );

  return (
    <SettingsLayout
      title="Change Password"
      onBack={navigation.goBack}
      footer={<Button label="Confirm" isLoading={isSaving} onPress={submit} />}
    >
      <View className="gap-6">
        <TextField
          label="Current password"
          icon={lockIcon}
          isPassword
          placeholder={PASSWORD_PLACEHOLDER}
          autoComplete="current-password"
          textContentType="password"
          {...bind('currentPassword')}
        />
        <TextField
          label="New password"
          icon={lockIcon}
          isPassword
          placeholder={PASSWORD_PLACEHOLDER}
          autoComplete="new-password"
          textContentType="newPassword"
          {...bind('newPassword')}
        />
        <TextField
          label="Confirm new password"
          icon={lockIcon}
          isPassword
          placeholder={PASSWORD_PLACEHOLDER}
          autoComplete="new-password"
          textContentType="newPassword"
          {...bind('confirmPassword')}
        />
        <View className="gap-2">
          {rules.map(rule => (
            <View
              key={rule.label}
              accessible
              accessibilityLabel={`${rule.label}, ${
                rule.isMet ? 'done' : 'not yet'
              }`}
              className="flex-row items-center gap-2"
            >
              <CheckCircleIcon
                width={16}
                height={16}
                color={rule.isMet ? colors.TEXT_TERTIARY : colors.TEXT_DISABLE}
              />
              <Text variant="body2" tone={rule.isMet ? 'primary' : 'disabled'}>
                {rule.label}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </SettingsLayout>
  );
}

export default ChangePasswordScreen;
