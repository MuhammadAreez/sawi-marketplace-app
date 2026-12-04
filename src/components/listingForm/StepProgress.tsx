import React from 'react';
import { View } from 'react-native';
import { Text } from '../common';

type Props = { current: number; total: number };

export function StepProgress({ current, total }: Props) {
  return (
    <View className="gap-2 px-5 pb-1 pt-[26px]">
      <View
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 1, max: total, now: current }}
        className="flex-row gap-1.5"
      >
        {Array.from({ length: total }, (_, index) => (
          <View
            key={index}
            className={`h-[3px] flex-1 rounded-sm ${
              index < current ? 'bg-bgTertiary2' : 'bg-bgDisable'
            }`}
          />
        ))}
      </View>
      <Text variant="tag">{`Step ${current} of ${total}`}</Text>
    </View>
  );
}

export default StepProgress;
