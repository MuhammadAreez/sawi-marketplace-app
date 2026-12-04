import React from 'react';
import { View } from 'react-native';
import { AlertIcon } from '../../../assets/icons';
import { Text } from '../common';

type Props = { title: string; items: string[] };

/** Red box listing what an irreversible action will do. */
export function DangerNotice({ title, items }: Props) {
  return (
    <View
      accessibilityRole="alert"
      className="gap-[7px] rounded-xl border border-error-600 bg-errorTint p-3.5"
    >
      <View className="flex-row items-center gap-2">
        <AlertIcon width={18} height={18} />
        <Text variant="h4">{title}</Text>
      </View>
      <View className="pl-[18px]">
        {items.map(item => (
          <Text key={item} variant="body2" className="leading-[21px]">
            {`·  ${item}`}
          </Text>
        ))}
      </View>
    </View>
  );
}

export default DangerNotice;
