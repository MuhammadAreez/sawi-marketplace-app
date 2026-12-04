import React from 'react';
import {
  ActivityIndicator,
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import {
  CameraIcon,
  CheckSmallIcon,
  UserLargeIcon,
} from '../../../assets/icons';
import { useTheme } from '../../theme';

const BADGE_ICON = 14;
const PLACEHOLDER_ICON = 60;

type Props = {
  source: ImageSourcePropType | null;
  /** `own` 96pt with a camera badge; `other` 84pt with a verified tick. */
  variant: 'own' | 'other';
  isVerified?: boolean;
  /** Makes the avatar a button, e.g. to change your own photo. */
  onPress?: () => void;
  /** Dims the photo behind a spinner, e.g. while a new one uploads. */
  isBusy?: boolean;
};

export function ProfileAvatar({
  source,
  variant,
  isVerified = false,
  onPress,
  isBusy = false,
}: Props) {
  const { colors } = useTheme();
  const isOwn = variant === 'own';
  const showBadge = isOwn || isVerified;

  const avatar = (
    <View className={isOwn ? undefined : 'pb-1'}>
      <View
        className={`items-center justify-center overflow-hidden rounded-full ${
          isOwn
            ? 'h-24 w-24 border-2 border-brandSecondary'
            : 'h-[84px] w-[84px] border-[3px] border-bgTertiary2'
        }`}
      >
        {source ? (
          <Image source={source} style={styles.photo} />
        ) : (
          <UserLargeIcon width={PLACEHOLDER_ICON} height={PLACEHOLDER_ICON} />
        )}
        {isBusy ? (
          <View className="absolute inset-0 items-center justify-center bg-bgTertiary">
            <ActivityIndicator color={colors.TEXT_TERTIARY} />
          </View>
        ) : null}
      </View>
      {showBadge ? (
        <View
          className={`absolute h-6 w-6 items-center justify-center rounded-full bg-bgTertiary2 ${
            isOwn ? 'bottom-0 right-0' : 'bottom-0.5 right-0.5'
          }`}
        >
          {isOwn ? (
            <CameraIcon
              width={BADGE_ICON}
              height={BADGE_ICON}
              color={colors.BG_SECONDARY}
            />
          ) : (
            <CheckSmallIcon width={BADGE_ICON} height={BADGE_ICON} />
          )}
        </View>
      ) : null}
    </View>
  );

  if (!onPress) return avatar;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Change profile photo"
      accessibilityState={{ busy: isBusy, disabled: isBusy }}
      disabled={isBusy}
      onPress={onPress}
    >
      {avatar}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%', height: '100%' },
});

export default ProfileAvatar;
