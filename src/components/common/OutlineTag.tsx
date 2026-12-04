import React from 'react';
import { View } from 'react-native';
import { Text } from './Text';

type Props = {
  label: string;
  /** `accent` is gold, e.g. "Seller" or "Selling"; `neutral` follows the text colour. */
  tone?: 'accent' | 'neutral';
};

/** Small outlined pill beside a name. */
export function OutlineTag({ label, tone = 'accent' }: Props) {
  return (
    <View
      className={`rounded-full border px-[9px] py-[2.667px] ${
        tone === 'accent' ? 'border-borderAccentSoft' : 'border-borderPrimary'
      }`}
    >
      <Text
        variant="inputData"
        tone={tone === 'accent' ? 'tertiary' : 'primary'}
      >
        {label}
      </Text>
    </View>
  );
}

export default OutlineTag;
