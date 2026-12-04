import {
  DefaultTheme,
  NavigationContainer,
  Theme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import AuthFlow from './auth';
import MainTabs from './main';
import { CreateListingScreen } from '../screens/listing/CreateListingScreen';
import { ChatScreen } from '../screens/messages/ChatScreen';
import { RateDealScreen } from '../screens/messages/RateDealScreen';
import { ListingViewerScreen } from '../screens/listing/ListingViewerScreen';
import { EditProfileScreen } from '../screens/profile/EditProfileScreen';
import { RemovedListingScreen } from '../screens/profile/RemovedListingScreen';
import { UserProfileScreen } from '../screens/profile/UserProfileScreen';
import { NotificationPromptScreen } from '../screens/notifications/NotificationPromptScreen';
import { OnboardingScreen } from '../screens/onboard/OnboardingScreen';
import { useAuthStore } from '../store/authStore';
import { useOnboardingStore } from '../store/onboardingStore';
import { darkPalette, lightPalette, useScheme } from '../theme';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = (dark: boolean): Theme => {
  const p = dark ? darkPalette : lightPalette;
  return {
    ...DefaultTheme,
    dark,
    colors: {
      ...DefaultTheme.colors,
      background: p.BG_SECONDARY,
      card: p.BG_SECONDARY,
      text: p.TEXT_PRIMARY,
      border: p.BORDER_TERTIARY,
      primary: p.BRAND,
    },
  };
};

/**
 * Screens are grouped by session: signing in or out swaps the whole group, so
 * there is no back stack across the auth boundary. Onboarding drops out once
 * finished, so signing out lands on Login. `getId` makes opening a screen
 * that is already in the stack (same profile, chat or listing) bring it
 * forward instead of stacking a copy, so back never loops.
 */
const Routes = () => {
  const scheme = useScheme();
  const isSignedIn = useAuthStore(s => s.session !== null);
  const hasCompletedOnboarding = useOnboardingStore(
    s => s.hasCompletedOnboarding,
  );

  return (
    <NavigationContainer theme={navTheme(scheme === 'dark')}>
      <Stack.Navigator
        screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
      >
        {isSignedIn ? (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen
              name="CreateListing"
              component={CreateListingScreen}
              getId={({ params }) => params?.listingId ?? 'new'}
              options={{
                animation: 'slide_from_bottom',
                gestureEnabled: false,
              }}
            />
            <Stack.Screen
              name="ListingViewer"
              component={ListingViewerScreen}
              getId={({ params }) =>
                `${params.listings.map(listing => listing.id).join()}@${
                  params.index
                }`
              }
            />
            <Stack.Screen
              name="UserProfile"
              component={UserProfileScreen}
              getId={({ params }) => params.userId}
            />
            <Stack.Screen name="EditProfile" component={EditProfileScreen} />
            <Stack.Screen
              name="RemovedListing"
              component={RemovedListingScreen}
              getId={({ params }) => params.listing.id}
              options={{ animation: 'slide_from_bottom' }}
            />
            <Stack.Screen
              name="Chat"
              component={ChatScreen}
              getId={({ params }) =>
                'chatId' in params
                  ? params.chatId
                  : `listing:${params.listingId}`
              }
            />
            <Stack.Screen
              name="RateDeal"
              component={RateDealScreen}
              getId={({ params }) => params.chatId}
            />
            <Stack.Screen
              name="NotificationPrompt"
              component={NotificationPromptScreen}
              options={{
                presentation: 'fullScreenModal',
                animation: 'slide_from_bottom',
                gestureEnabled: false,
              }}
            />
          </>
        ) : (
          <>
            {hasCompletedOnboarding ? null : (
              <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            )}
            <Stack.Screen name="Auth" component={AuthFlow} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Routes;
