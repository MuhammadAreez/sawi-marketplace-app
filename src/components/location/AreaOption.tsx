import React from 'react';
import { Pressable, View } from 'react-native';
import { Area } from '../../types/location';
import { Radio, Text } from '../common';

type Props = {
  area: Area;
  isSelected: boolean;
  badge?: string;
  onPress?: () => void;
};

export function AreaOption({ area, isSelected, badge, onPress }: Props) {
  return (
    <View className="w-full pb-2">
      <Pressable
        accessibilityRole="radio"
        accessibilityState={{ checked: isSelected }}
        accessibilityLabel={`${area.name}, ${area.city}`}
        disabled={!onPress}
        onPress={onPress}
        className={`w-full flex-row items-center gap-3.5 border p-3.5 ${
          isSelected
            ? 'rounded-lg border-textTertiary bg-bgTertiary5'
            : 'rounded-[14px] border-transparent'
        }`}
      >
        <View className="h-6 w-6 items-center justify-center">
          <Radio checked={isSelected} />
        </View>
        <View className="flex-1 gap-px">
          <Text variant="body1">{area.name}</Text>
          <Text variant="body3" tone="disabled">
            {`${area.city}, UAE`}
          </Text>
        </View>
        {badge ? (
          <View className="rounded-xl bg-chipBg px-2.5 py-1">
            <Text variant="body3" tone="chip">
              {badge}
            </Text>
          </View>
        ) : null}
      </Pressable>
    </View>
  );
}

export default AreaOption;
