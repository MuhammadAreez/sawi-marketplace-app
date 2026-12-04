import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { CloseSmallIcon } from '../../../assets/icons';
import { Text } from '../common';

type Props<K extends string> = {
  chips: { key: K; label: string }[];
  onRemove: (key: K) => void;
  onClearAll: () => void;
};

/** Removable chips for what is narrowing the results, with Clear All. */
export function AppliedFilters<K extends string>({
  chips,
  onRemove,
  onClearAll,
}: Props<K>) {
  if (chips.length === 0) return null;

  return (
    <View className="flex-row items-center gap-3 px-4 py-2">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="gap-2"
        className="flex-1"
      >
        {chips.map(chip => (
          <Pressable
            key={chip.key}
            accessibilityRole="button"
            accessibilityLabel={`Remove filter ${chip.label}`}
            onPress={() => onRemove(chip.key)}
            className="flex-row items-center gap-1 rounded-full bg-bgTertiary2 px-2.5 py-2 active:opacity-70"
          >
            <Text variant="chip" tone="contrast">
              {chip.label}
            </Text>
            <CloseSmallIcon width={14} height={14} />
          </Pressable>
        ))}
      </ScrollView>
      <Pressable accessibilityRole="button" hitSlop={12} onPress={onClearAll}>
        <Text variant="inputData" tone="tertiary">
          Clear All
        </Text>
      </Pressable>
    </View>
  );
}

export default AppliedFilters;
