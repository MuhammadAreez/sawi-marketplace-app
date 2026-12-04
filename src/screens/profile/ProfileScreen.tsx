import React, { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SettingIcon } from '../../../assets/icons';
import { AuthBackground } from '../../components/auth';
import {
  CircleButton,
  RetryMessage,
  ScreenHeader,
} from '../../components/common';
import { ListingSheetHost } from '../../components/listing';
import { useTabBarHeight } from '../../components/navigation';
import {
  ProfileHeader,
  ProfileSections,
  ProfileTab,
} from '../../components/profile';
import { useListingNavigation } from '../../hooks/listing/useListingNavigation';
import { useListingSheets } from '../../hooks/listing/useListingSheets';
import { useChangeAvatar } from '../../hooks/profile/useChangeAvatar';
import { useCurrentUserId, useProfile } from '../../hooks/profile/useProfile';
import { ProfileStackScreenProps } from '../../routes/types';
import { useTheme } from '../../theme';
import { ListingStatus } from '../../types/listing';

type Props = ProfileStackScreenProps<'ProfileHome'>;

const HEADER_TOP_GAP = 4;

export function ProfileScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const tabBarHeight = useTabBarHeight();
  const userId = useCurrentUserId() ?? '';
  const { profile, isLoading, isError, retry } = useProfile(userId);
  const { changePhoto, isChangingPhoto } = useChangeAvatar();
  const [tab, setTab] = useState<ProfileTab>('listings');
  const [status, setStatus] = useState<ListingStatus>('active');
  const { sheet, setSheet, dialog, setDialog } = useListingSheets();
  const listingNavigation = useListingNavigation();

  const renderBody = () => {
    if (isLoading) {
      return (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={colors.TEXT_TERTIARY} />
        </View>
      );
    }
    if (isError || !profile) {
      return (
        <View className="flex-1 justify-center">
          <RetryMessage
            message="We couldn't load your profile."
            onRetry={retry}
          />
        </View>
      );
    }
    return (
      <ProfileSections
        profile={profile}
        isOwn
        header={
          <ProfileHeader
            profile={profile}
            isOwn
            actionLabel="Edit Profile"
            onAction={() => navigation.navigate('EditProfile')}
            onChangePhoto={changePhoto}
            isChangingPhoto={isChangingPhoto}
          />
        }
        tab={tab}
        onTabChange={setTab}
        status={status}
        onStatusChange={setStatus}
        onOpenListing={(listings, index) =>
          navigation.navigate('ListingViewer', { listings, index })
        }
        onListingMore={listing => setSheet({ type: 'listingOptions', listing })}
        bottomInset={tabBarHeight + 16}
      />
    );
  };

  return (
    <AuthBackground>
      <View style={{ paddingTop: insets.top + HEADER_TOP_GAP }}>
        <ScreenHeader
          trailing={
            <CircleButton
              accessibilityLabel="Settings"
              surface="plain"
              onPress={() => navigation.navigate('Settings')}
            >
              <SettingIcon width={20} height={20} />
            </CircleButton>
          }
        />
      </View>
      {renderBody()}
      <ListingSheetHost
        sheet={sheet}
        dialog={dialog}
        onSheetChange={setSheet}
        onDialogChange={setDialog}
        {...listingNavigation}
      />
    </AuthBackground>
  );
}

export default ProfileScreen;
