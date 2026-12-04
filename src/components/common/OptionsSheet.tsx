import React from 'react';
import { View } from 'react-native';
import { BottomSheet } from './BottomSheet';
import { SheetRow } from './SheetRow';
import { Text } from './Text';

export type SheetOption = {
  label: string;
  onPress: () => void;
  isDestructive?: boolean;
};

type Props = {
  options: SheetOption[];
  onDismiss: () => void;
  isDimmed?: boolean;
};

/** A plain list of actions, divided by hairlines; destructive ones in red. */
export function OptionsSheet({ options, onDismiss, isDimmed }: Props) {
  return (
    <BottomSheet onDismiss={onDismiss} isDimmed={isDimmed}>
      <View className="w-full">
        {options.map((option, index) => (
          <SheetRow
            key={option.label}
            accessibilityRole="button"
            isLast={index === options.length - 1}
            onPress={option.onPress}
          >
            <Text
              variant="body1"
              tone={option.isDestructive ? 'error' : 'primary'}
            >
              {option.label}
            </Text>
          </SheetRow>
        ))}
      </View>
    </BottomSheet>
  );
}

export default OptionsSheet;
