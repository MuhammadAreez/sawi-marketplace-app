import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SvgProps } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AreaIcon,
  LocationLargeIcon,
  PadlockIcon,
  SortIcon,
} from '../../../assets/icons';
import { useTheme } from '../../theme';
import { Text, ThemedModal } from '../common';

const BENEFITS: { label: string; Icon: React.FC<SvgProps> }[] = [
  { label: 'Nearest-first sorting', Icon: SortIcon },
  { label: 'Listings in your area of Dubai', Icon: AreaIcon },
  { label: 'Never shared with other users', Icon: PadlockIcon },
];

const MIN_BOTTOM_PADDING = 30;

type Props = { visible: boolean; onAllow: () => void; onDismiss: () => void };

export function LocationPermissionPrimer({
  visible,
  onAllow,
  onDismiss,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <ThemedModal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onDismiss}
    >
      <View
        className="flex-1 bg-surfaceDeep px-6"
        style={{ paddingTop: insets.top + 30 }}
      >
        <View className="items-center">
          <View className="mb-[22px] h-[104px] w-[104px] items-center justify-center rounded-full border border-textTertiary">
            <LocationLargeIcon width={44} height={44} />
          </View>
          <Text variant="h2Bold" className="pb-2.5 text-center">
            Find items near you
          </Text>
          <Text
            variant="body1"
            tone="muted"
            className="max-w-[300px] text-center leading-6"
          >
            We use your approximate location to show nearby listings and sort by
            distance.
          </Text>
        </View>
        <View className="w-full gap-3 pt-6">
          {BENEFITS.map(({ label, Icon }) => (
            <View key={label} className="flex-row items-center gap-3">
              <View className="h-9 w-9 items-center justify-center rounded-full border border-borderChip bg-surfaceChip">
                <Icon width={18} height={18} />
              </View>
              <Text variant="body1">{label}</Text>
            </View>
          ))}
        </View>
      </View>
      <View
        style={[
          styles.actions,
          {
            paddingBottom: Math.max(insets.bottom, MIN_BOTTOM_PADDING),
            experimental_backgroundImage: `linear-gradient(0deg, ${colors.SURFACE_DEEP} 62%, transparent 100%)`,
          },
        ]}
        className="gap-2.5 px-4 pt-[18px]"
      >
        <Pressable
          accessibilityRole="button"
          onPress={onAllow}
          className="h-[50px] items-center justify-center rounded-[25px] bg-buttonBg active:opacity-80"
        >
          <Text variant="buttonStrong" tone="buttonText">
            Allow Location
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={onDismiss}
          className="h-[50px] items-center justify-center rounded-[25px]"
        >
          <Text variant="buttonStrong" tone="muted">
            Not now
          </Text>
        </Pressable>
      </View>
    </ThemedModal>
  );
}

const styles = StyleSheet.create({
  actions: { position: 'absolute', left: 0, right: 0, bottom: 0 },
});

export default LocationPermissionPrimer;
