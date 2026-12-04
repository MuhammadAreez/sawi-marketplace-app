import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '../common';

type Props = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  children: React.ReactNode;
};

/** Eyebrow heading with wrapped pills underneath. */
export function SearchSection({
  title,
  actionLabel,
  onAction,
  children,
}: Props) {
  return (
    <View className="gap-3 pt-[18px]">
      <View className="flex-row items-center justify-between">
        <Text variant="eyebrow" tone="disabled">
          {title}
        </Text>
        {actionLabel && onAction ? (
          <Pressable
            accessibilityRole="button"
            hitSlop={12}
            onPress={onAction}
            className="px-1.5 py-px"
          >
            <Text variant="inputData" tone="tertiary">
              {actionLabel}
            </Text>
          </Pressable>
        ) : null}
      </View>
      <View className="flex-row flex-wrap gap-2">{children}</View>
    </View>
  );
}

export default SearchSection;
