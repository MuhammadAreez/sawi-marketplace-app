import React from 'react';
import { View } from 'react-native';
import { RadioCheckedIcon, RadioUncheckedIcon } from '../../../assets/icons';

type Props = {
  checked: boolean;
  /** `accent` draws the empty ring in the accent colour (report reasons). */
  tone?: 'muted' | 'accent';
};

export function Radio({ checked, tone = 'muted' }: Props) {
  if (checked) return <RadioCheckedIcon width={24} height={24} />;
  if (tone === 'accent') return <RadioUncheckedIcon width={24} height={24} />;
  return (
    <View className="h-[22px] w-[22px] rounded-full border-2 border-neutral-500" />
  );
}

export default Radio;
