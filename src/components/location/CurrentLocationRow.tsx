import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { ChevronRightIcon, TargetIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';
import { Text } from '../common';

type Props = { isLocating?: boolean; onPress?: () => void };

export function CurrentLocationRow({ isLocating = false, onPress }: Props) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ busy: isLocating }}
      disabled={isLocating || !onPress}
      onPress={onPress}
      className="w-full flex-row items-center gap-3.5 py-3.5"
    >
      <View className="h-10 w-10 items-center justify-center rounded-full bg-chipBg">
        <TargetIcon width={20} height={20} color={colors.CHIP_TEXT} />
      </View>
      <View className="flex-1 gap-px">
        <Text variant="body1">Use my current location</Text>
        <Text variant="body3" tone="disabled">
          {isLocating ? 'Locating…' : 'Detect where I am now'}
        </Text>
      </View>
      {isLocating ? (
        <ActivityIndicator size="small" color={colors.TEXT_TERTIARY} />
      ) : (
        <View className="pb-1">
          <ChevronRightIcon width={16} height={16} />
        </View>
      )}
    </Pressable>
  );
}

export default CurrentLocationRow;
