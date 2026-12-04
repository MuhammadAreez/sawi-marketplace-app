import React from 'react';
import { Pressable, View } from 'react-native';
import { PinIcon } from '../../../assets/icons';
import { Area } from '../../types/location';
import { Text } from '../common';

type Props = { area: Area; onPress: () => void };

export function AreaListItem({ area, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${area.name}, ${area.city}`}
      onPress={onPress}
      className="w-full flex-row items-center gap-3.5 border-b border-borderTertiary2 py-[13px]"
    >
      <PinIcon width={20} height={20} />
      <View className="flex-1 gap-px">
        <Text variant="body1">{area.name}</Text>
        <Text variant="body3" tone="disabled">
          {area.city}
        </Text>
      </View>
    </Pressable>
  );
}

export default AreaListItem;
