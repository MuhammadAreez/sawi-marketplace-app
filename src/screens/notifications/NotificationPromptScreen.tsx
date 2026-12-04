import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SvgProps } from 'react-native-svg';
import {
  BellRingIcon,
  ChatLineIcon,
  ShieldCheckIcon,
  StarLineIcon,
} from '../../../assets/icons';
import { Text } from '../../components/common';
import { useNotificationPrompt } from '../../hooks/notifications/useNotificationPrompt';
import { RootStackParamList } from '../../routes/types';
import { useTheme } from '../../theme';

const CONTENT_TOP_GAP = 30;
const BOTTOM_GAP = 30;

const BENEFITS: { label: string; Icon: React.ComponentType<SvgProps> }[] = [
  { label: 'New messages and offers to meet', Icon: ChatLineIcon },
  { label: 'Review requests after a deal', Icon: StarLineIcon },
  { label: 'Safety and account alerts', Icon: ShieldCheckIcon },
];

type Props = NativeStackScreenProps<RootStackParamList, 'NotificationPrompt'>;

/**
 * Explains notifications before the one-time system prompt. Opened by
 * `useAskForNotifications` when they first become useful, not at sign-in.
 */
export function NotificationPromptScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { allow, notNow, isRequesting } = useNotificationPrompt(
    navigation.goBack,
  );

  return (
    <View
      className="flex-1 bg-surfaceDeep px-6"
      style={{ paddingTop: insets.top + CONTENT_TOP_GAP }}
    >
      <View className="flex-1 items-center">
        <View className="pb-[22px]">
          <View className="h-[104px] w-[104px] items-center justify-center rounded-full border border-borderBrand">
            <BellRingIcon width={44} height={44} />
          </View>
        </View>
        <Text
          variant="h2Bold"
          accessibilityRole="header"
          className="pb-2.5 text-center"
        >
          Never Miss A Message
        </Text>
        <Text
          variant="body1"
          tone="muted"
          className="max-w-[300px] text-center leading-6"
        >
          Turn on notifications so you hear from buyers and sellers right away.
        </Text>
        <View className="w-full gap-3 pt-6">
          {BENEFITS.map(({ label, Icon }) => (
            <View key={label} className="flex-row items-center gap-3">
              <View className="h-9 w-9 items-center justify-center rounded-full border border-borderChip bg-surfaceChip">
                <Icon width={18} height={18} color={colors.TEXT_TERTIARY} />
              </View>
              <Text variant="body1" className="flex-1">
                {label}
              </Text>
            </View>
          ))}
        </View>
      </View>
      <View
        className="-mx-2 gap-2.5"
        style={{ paddingBottom: Math.max(insets.bottom, BOTTOM_GAP) }}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ busy: isRequesting }}
          disabled={isRequesting}
          onPress={allow}
          className="h-[50px] items-center justify-center rounded-full bg-buttonBg active:opacity-80"
        >
          {isRequesting ? (
            <ActivityIndicator color={colors.BUTTON_TEXT} />
          ) : (
            <Text variant="buttonStrong" tone="buttonText">
              Allow Notifications
            </Text>
          )}
        </Pressable>
        <Pressable
          accessibilityRole="button"
          disabled={isRequesting}
          onPress={notNow}
          className="h-[50px] items-center justify-center rounded-full active:opacity-70"
        >
          <Text variant="buttonStrong" tone="muted">
            Not now
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

export default NotificationPromptScreen;
