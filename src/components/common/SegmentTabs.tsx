import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from './Text';

export type SegmentTab<K extends string> = {
  key: K;
  label: string;
  /** Shown beside the label in the accent colour. */
  count?: number;
};

type Props<K extends string> = {
  tabs: SegmentTab<K>[];
  activeKey: K;
  onChange: (key: K) => void;
};

/** Equal-width text tabs with an underline under the active one. */
export function SegmentTabs<K extends string>({
  tabs,
  activeKey,
  onChange,
}: Props<K>) {
  return (
    <View
      accessibilityRole="tablist"
      className="flex-row border-b-[0.667px] border-borderTertiary2"
    >
      {tabs.map(tab => {
        const isActive = tab.key === activeKey;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            onPress={() => onChange(tab.key)}
            className={`-mb-px flex-1 flex-row items-center justify-center gap-1 border-b-2 pb-3.5 pt-3 ${
              isActive ? 'border-bgTertiary2' : 'border-transparent'
            }`}
          >
            <Text variant="h4">{tab.label}</Text>
            {tab.count ? (
              <Text variant="inputData" tone="tertiary">
                {tab.count}
              </Text>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

export default SegmentTabs;
