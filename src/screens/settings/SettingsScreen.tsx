import React, { useState } from 'react';
import {
  BanIcon,
  DocumentIcon,
  HelpIcon,
  LogoutIcon,
  MailLineIcon,
  PadlockIcon,
  TrashIcon,
} from '../../../assets/icons';
import { ConfirmDialog } from '../../components/common';
import {
  SettingsLayout,
  SettingsRow,
  SettingsSection,
} from '../../components/settings';
import { useSignOut } from '../../hooks/settings/useAccountActions';
import { useBlockedUsers } from '../../hooks/settings/useBlockedUsers';
import { useContactSupport } from '../../hooks/settings/useContactSupport';
import { ProfileStackScreenProps } from '../../routes/types';
import { useAuthStore } from '../../store/authStore';

type Props = ProfileStackScreenProps<'Settings'>;

export function SettingsScreen({ navigation }: Props) {
  const email = useAuthStore(s => s.session?.user.email);
  const { users: blockedUsers } = useBlockedUsers();
  const { signOut, isSigningOut } = useSignOut();
  const contactSupport = useContactSupport();
  const [isConfirmingSignOut, setIsConfirmingSignOut] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  return (
    <SettingsLayout title="Settings" onBack={navigation.goBack}>
      <SettingsSection title="Account" isFirst>
        <SettingsRow
          label="Email & Phone"
          Icon={MailLineIcon}
          value={email}
          onPress={() => navigation.navigate('EmailPhone')}
        />
        <SettingsRow
          label="Change Password"
          Icon={PadlockIcon}
          onPress={() => navigation.navigate('ChangePassword')}
        />
        <SettingsRow
          label="Blocked Users"
          Icon={BanIcon}
          value={blockedUsers.length ? String(blockedUsers.length) : undefined}
          onPress={() => navigation.navigate('BlockedUsers')}
        />
      </SettingsSection>
      <SettingsSection title="Support & Legal">
        <SettingsRow
          label="Help & Contact Us"
          Icon={HelpIcon}
          onPress={contactSupport}
        />
        <SettingsRow
          label="Terms Of Service"
          Icon={DocumentIcon}
          onPress={() => navigation.navigate('Legal', { document: 'terms' })}
        />
        <SettingsRow
          label="Privacy Policy"
          Icon={DocumentIcon}
          onPress={() => navigation.navigate('Legal', { document: 'privacy' })}
        />
      </SettingsSection>
      <SettingsSection title="Session">
        <SettingsRow
          label="Sign Out"
          Icon={LogoutIcon}
          hasChevron={false}
          onPress={() => setIsConfirmingSignOut(true)}
        />
        <SettingsRow
          label="Delete Account"
          Icon={TrashIcon}
          isDestructive
          onPress={() => navigation.navigate('DeleteAccount')}
        />
      </SettingsSection>
      <ConfirmDialog
        visible={isConfirmingSignOut}
        title="Signing Out?"
        message="You can log back in anytime with your email, Google or Apple."
        confirmLabel="Sign Out"
        isConfirming={isSigningOut}
        onConfirm={() => {
          setIsLeaving(true);
          setIsConfirmingSignOut(false);
        }}
        onCancel={() => setIsConfirmingSignOut(false)}
        onHidden={isLeaving ? signOut : undefined}
      />
    </SettingsLayout>
  );
}

export default SettingsScreen;
