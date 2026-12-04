import React from 'react';
import { View } from 'react-native';
import { Text } from '../common';

type Props = { title: string; isFirst?: boolean; children: React.ReactNode };

export function SettingsSection({ title, isFirst = false, children }: Props) {
  return (
    <View>
      <View className={`pb-1.5 ${isFirst ? 'pt-1.5' : 'pt-[18px]'}`}>
        <Text variant="eyebrow" tone="disabled" accessibilityRole="header">
          {title}
        </Text>
      </View>
      {children}
    </View>
  );
}

export default SettingsSection;
