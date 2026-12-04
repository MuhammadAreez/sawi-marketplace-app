import React from 'react';
import { View } from 'react-native';
import { Text } from '../common';

type Props = { title: string; subtitle?: string };

export function SheetHeader({ title, subtitle }: Props) {
  return (
    <View className="w-full gap-1">
      <Text variant="h3">{title}</Text>
      {subtitle ? <Text variant="body2">{subtitle}</Text> : null}
    </View>
  );
}

export default SheetHeader;
