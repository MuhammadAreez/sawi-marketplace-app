import React from 'react';
import { Pressable } from 'react-native';
import { Text } from './Text';

const SIZE = {
  /** Feed top bar. */
  sm: { height: 'h-9', padding: 'px-3' },
  /** Category results row. */
  md: { height: 'h-[38px]', padding: 'px-4' },
} as const;

type Props = {
  label: string;
  isActive?: boolean;
  size?: keyof typeof SIZE;
  /** Extra side padding for short labels such as "+4". */
  isWide?: boolean;
  onPress: () => void;
};

/** Pill for picking a category over a photo or the app background. */
export function CategoryChip({
  label,
  isActive = false,
  size = 'sm',
  isWide = false,
  onPress,
}: Props) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: isActive }}
      onPress={onPress}
      className={`${SIZE[size].height} ${
        isWide ? 'px-4' : SIZE[size].padding
      } items-center justify-center rounded-pill ${
        isActive ? 'bg-brand' : 'border border-borderTertiary2 bg-overlayChipBg'
      }`}
    >
      <Text variant="chip" tone={isActive ? 'buttonText' : 'primary'}>
        {label}
      </Text>
    </Pressable>
  );
}

export default CategoryChip;
