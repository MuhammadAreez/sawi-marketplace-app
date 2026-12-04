import React from 'react';
import { Pressable } from 'react-native';
import { Text } from './Text';

type Props = {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  /** `radio` for a pick-one group, `checkbox` when it can be cleared. */
  role?: 'radio' | 'checkbox';
  /** Exact width where the design fixes one; otherwise at least 62pt. */
  width?: number;
};

/** Rounded option: gold when selected, outlined otherwise. */
export function ChoiceChip({
  label,
  isSelected,
  onPress,
  role = 'radio',
  width,
}: Props) {
  return (
    <Pressable
      accessibilityRole={role}
      accessibilityState={{ checked: isSelected }}
      onPress={onPress}
      style={width ? { width } : undefined}
      className={`${
        width ? '' : 'min-w-[62px]'
      } items-center rounded-full px-2.5 py-2 ${
        isSelected ? 'bg-bgTertiary2' : 'border border-textPrimary'
      }`}
    >
      <Text variant="chip" tone={isSelected ? 'contrast' : 'primary'}>
        {label}
      </Text>
    </Pressable>
  );
}

export default ChoiceChip;
