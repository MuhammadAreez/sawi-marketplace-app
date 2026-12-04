import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '../common';

type Props = {
  label: string;
  value: string;
  isLast: boolean;
  /** Shows an "Edit" link after the value. */
  onEdit?: () => void;
};

/** Label on the left, value on the right, divided from the next row. */
export function DetailRow({ label, value, isLast, onEdit }: Props) {
  return (
    <View
      className={`flex-row items-center justify-between gap-3 px-0.5 py-[11px] ${
        isLast ? '' : 'border-b border-borderChip'
      }`}
    >
      <Text variant="count">{label}</Text>
      <View className="flex-shrink flex-row items-center gap-3">
        <Text
          variant="h4"
          tone="disabled"
          numberOfLines={1}
          className="flex-shrink"
        >
          {value}
        </Text>
        {onEdit ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Edit ${label.toLowerCase()}`}
            hitSlop={{ top: 14, bottom: 14, left: 8, right: 8 }}
            onPress={onEdit}
          >
            <Text variant="inputData" tone="tertiary">
              Edit
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

export default DetailRow;
