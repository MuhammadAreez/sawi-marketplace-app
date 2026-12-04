import React from 'react';
import { Pressable } from 'react-native';
import { CloseIcon, TrendingIcon } from '../../../assets/icons';
import { Text } from '../common';

type Props = {
  label: string;
  onPress: () => void;
  /** Recent searches get a remove button; trending ones a flame. */
  onRemove?: () => void;
};

export function SearchPill({ label, onPress, onRemove }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Search for ${label}`}
      onPress={onPress}
      className="flex-row items-center gap-1.5 rounded-[14px] border border-borderTertiary2 bg-bgSecondary px-3 py-2 active:opacity-70"
    >
      {onRemove ? null : <TrendingIcon width={13} height={13} />}
      <Text variant="inputTag">{label}</Text>
      {onRemove ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Remove ${label} from recent searches`}
          hitSlop={12}
          onPress={onRemove}
        >
          <CloseIcon width={12} height={12} />
        </Pressable>
      ) : null}
    </Pressable>
  );
}

export default SearchPill;
