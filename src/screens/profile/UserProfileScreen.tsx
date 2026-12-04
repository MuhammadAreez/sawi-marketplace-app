import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MoreVerticalIcon } from '../../../assets/icons';
import { AuthBackground } from '../../components/auth';
import {
  CircleButton,
  PopoverMenu,
  RetryMessage,
  ScreenHeader,
} from '../../components/common';
import {
  BlockedUserNotice,
  BlockUserDialog,
  ProfileHeader,
  ProfileSections,
  ProfileTab,
} from '../../components/profile';
import { TabBarView, useTabBarHeight } from '../../components/navigation';
import { useOpenTab } from '../../hooks/common/useOpenTab';
import { useListingNavigation } from '../../hooks/listing/useListingNavigation';
import { useProfile } from '../../hooks/profile/useProfile';
import { useBlockUser } from '../../hooks/profile/useProfileActions';
import { RootStackParamList } from '../../routes/types';
import { useTheme } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'UserProfile'>;

const HEADER_TOP_GAP = 4;
const BUTTON_SIZE = 38;
/** The menu hangs just under the ⋮ button, inset from the screen edge. */
const MENU_GAP = 1;
const MENU_RIGHT = 40;
const BOTTOM_GAP = 16;
/** Where the design places the confirmation below the top bar. */
const BLOCKED_TOP_GAP = 158;

/** Another user's public profile: their active listings and reviews. */
export function UserProfileScreen({ navigation, route }: Props) {
  const { userId } = route.params;
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { profile, isLoading, isError, retry } = useProfile(userId);
  const { block, isBlocking, isBlocked } = useBlockUser(userId);
  const { onMessageUser } = useListingNavigation();
  const openTab = useOpenTab();
  const tabBarHeight = useTabBarHeight();
  const [tab, setTab] = useState<ProfileTab>('listings');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isConfirmingBlock, setIsConfirmingBlock] = useState(false);
  const headerTop = insets.top + HEADER_TOP_GAP;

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
            message="We couldn't load this profile."
            onRetry={retry}
          />
        </View>
      );
    }
    if (isBlocked) {
      return (
        <View style={{ paddingTop: BLOCKED_TOP_GAP }}>
          <BlockedUserNotice name={profile.name} />
        </View>
      );
    }
    return (
      <ProfileSections
        profile={profile}
        isOwn={false}
        header={
          <ProfileHeader
            profile={profile}
            isOwn={false}
            actionLabel="Message"
            onAction={() => onMessageUser(userId)}
          />
        }
        tab={tab}
        onTabChange={setTab}
        onOpenListing={(listings, index) =>
          navigation.navigate('ListingViewer', { listings, index })
        }
        bottomInset={tabBarHeight + BOTTOM_GAP}
      />
    );
  };

  return (
    <AuthBackground>
      <View style={{ paddingTop: headerTop }}>
        <ScreenHeader
          onBack={navigation.goBack}
          trailing={
            profile && !isBlocked ? (
              <CircleButton
                accessibilityLabel="More options"
                surface="plain"
                onPress={() => setIsMenuOpen(true)}
              >
                <MoreVerticalIcon
                  width={16.52}
                  height={16.52}
                  color={colors.TEXT_PRIMARY}
                />
              </CircleButton>
            ) : undefined
          }
        />
      </View>
      {renderBody()}
      <PopoverMenu
        visible={isMenuOpen}
        anchor={{
          top: headerTop + BUTTON_SIZE + MENU_GAP,
          right: MENU_RIGHT,
        }}
        items={[
          { label: 'Block User', onPress: () => setIsConfirmingBlock(true) },
        ]}
        onClose={() => setIsMenuOpen(false)}
      />
      {profile ? (
        <BlockUserDialog
          visible={isConfirmingBlock}
          name={profile.name}
          avatar={profile.avatar}
          isVerified={profile.isVerified}
          isBlocking={isBlocking}
          onConfirm={() => block(() => setIsConfirmingBlock(false))}
          onCancel={() => setIsConfirmingBlock(false)}
        />
      ) : null}
      <TabBarView activeTab={null} onTabPress={openTab} />
    </AuthBackground>
  );
}

export default UserProfileScreen;
