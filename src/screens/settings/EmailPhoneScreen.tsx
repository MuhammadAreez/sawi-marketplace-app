import React from 'react';
import { View } from 'react-native';
import { CallIcon, MailIcon } from '../../../assets/icons';
import { Button, Text, TextField } from '../../components/common';
import { SettingsLayout } from '../../components/settings';
import { useContactForm } from '../../hooks/settings/useContactChange';
import { ProfileStackScreenProps } from '../../routes/types';
import { useAuthStore } from '../../store/authStore';
import { User } from '../../types/auth';

type Props = ProfileStackScreenProps<'EmailPhone'>;

function ContactForm({
  user,
  navigation,
}: {
  user: User;
  navigation: Props['navigation'];
}) {
  const { bind, isUnchanged, submit, isSending } = useContactForm(
    user,
    change => navigation.navigate('VerifyContact', change),
  );

  return (
    <SettingsLayout
      title="Email & Phone"
      onBack={navigation.goBack}
      footer={
        <Button
          label="Confirm"
          isLoading={isSending}
          onPress={isUnchanged ? navigation.goBack : submit}
        />
      }
    >
      <View className="gap-6">
        <TextField
          label="Email"
          icon={<MailIcon width={16.125} height={13.875} />}
          placeholder="JohnDoe@gmail.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="next"
          {...bind('email')}
        />
        <TextField
          label="Phone"
          icon={<CallIcon width={18} height={18} />}
          placeholder="+1234567890"
          keyboardType="phone-pad"
          autoComplete="tel"
          textContentType="telephoneNumber"
          {...bind('phone')}
        />
      </View>
      <Text variant="body2" tone="disabled" className="pt-[34px]">
        Changing your email or phone needs a verification code sent to the new
        one.
      </Text>
    </SettingsLayout>
  );
}

export function EmailPhoneScreen({ navigation }: Props) {
  const user = useAuthStore(s => s.session?.user);
  return user ? <ContactForm user={user} navigation={navigation} /> : null;
}

export default EmailPhoneScreen;
