import React from 'react';
import { Pressable, View } from 'react-native';
import { CheckboxCheckIcon } from '../../../assets/icons';

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  accessibilityLabel: string;
};

export function Checkbox({ checked, onChange, accessibilityLabel }: Props) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={accessibilityLabel}
      hitSlop={8}
      onPress={() => onChange(!checked)}
      className="h-6 w-6 items-center justify-center"
    >
      <View
        className={`h-[18px] w-[18px] rounded-sm ${
          checked ? 'bg-bgTertiary2' : 'border-[1.5px] border-bgTertiary2'
        }`}
      />
      {checked ? (
        <View className="absolute inset-0">
          <CheckboxCheckIcon width={24} height={24} />
        </View>
      ) : null}
    </Pressable>
  );
}

export default Checkbox;
