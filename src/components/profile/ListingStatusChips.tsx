import React from 'react';
import { Pressable, View } from 'react-native';
import { ListingStatus } from '../../types/listing';
import { Text, TextTone } from '../common';

/** Each status keeps its own colour; the selected one is filled. */
const STATUSES: {
  key: ListingStatus;
  label: string;
  outline: string;
  fill: string;
  tone: TextTone;
  selectedTone: TextTone;
}[] = [
  {
    key: 'active',
    label: 'Active',
    outline: 'border-borderBrand',
    fill: 'bg-bgTertiary2',
    tone: 'tertiary',
    selectedTone: 'contrast',
  },
  {
    key: 'removed',
    label: 'Removed',
    outline: 'border-error-600',
    fill: 'bg-error-600',
    tone: 'error',
    selectedTone: 'contrast',
  },
  {
    key: 'sold',
    label: 'Sold',
    outline: 'border-textPrimary',
    fill: 'bg-textPrimary',
    tone: 'primary',
    selectedTone: 'inverse',
  },
];

type Props = {
  value: ListingStatus;
  onChange: (status: ListingStatus) => void;
};

export function ListingStatusChips({ value, onChange }: Props) {
  return (
    <View accessibilityRole="tablist" className="flex-row gap-2 px-4 pt-3.5">
      {STATUSES.map(status => {
        const isSelected = status.key === value;
        return (
          <Pressable
            key={status.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            onPress={() => onChange(status.key)}
            className={`w-[81px] items-center rounded-full px-2.5 py-2 ${
              isSelected ? status.fill : `border ${status.outline}`
            }`}
          >
            <Text
              variant="chip"
              tone={isSelected ? status.selectedTone : status.tone}
            >
              {status.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default ListingStatusChips;
