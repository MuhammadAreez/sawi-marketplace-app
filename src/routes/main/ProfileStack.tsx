import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { ProfileScreen } from '../../screens/profile/ProfileScreen';
import { BlockedUsersScreen } from '../../screens/settings/BlockedUsersScreen';
import { ChangePasswordScreen } from '../../screens/settings/ChangePasswordScreen';
import { DeleteAccountScreen } from '../../screens/settings/DeleteAccountScreen';
import { EmailPhoneScreen } from '../../screens/settings/EmailPhoneScreen';
import { LegalScreen } from '../../screens/settings/LegalScreen';
import { SettingsScreen } from '../../screens/settings/SettingsScreen';
import { VerifyContactScreen } from '../../screens/settings/VerifyContactScreen';
import { ProfileStackParamList } from '../types';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

/** Settings live inside the Profile tab so the tab bar stays visible, as designed. */
export function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileHome" component={ProfileScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="EmailPhone" component={EmailPhoneScreen} />
      <Stack.Screen name="VerifyContact" component={VerifyContactScreen} />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
      <Stack.Screen name="BlockedUsers" component={BlockedUsersScreen} />
      <Stack.Screen name="DeleteAccount" component={DeleteAccountScreen} />
      <Stack.Screen name="Legal" component={LegalScreen} />
    </Stack.Navigator>
  );
}

export default ProfileStack;
