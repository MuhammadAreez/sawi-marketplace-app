import React from 'react';
import { View } from 'react-native';
import { useScheme } from '../../theme';

type Props = { count: number; activeIndex: number };

export function PageIndicator({ count, activeIndex }: Props) {
  const scheme = useScheme();
  const color = scheme === 'dark' ? 'bg-white' : 'bg-black';

  return (
    <View
      className={`flex-row gap-2 ${scheme === 'light' ? 'opacity-[0.78]' : ''}`}
    >
      {Array.from({ length: count }, (_, i) => (
        <View
          key={i}
          className={`h-1 rounded-[13px] ${color} ${
            i === activeIndex ? 'w-[82px]' : 'w-5 opacity-[0.58]'
          }`}
        />
      ))}
    </View>
  );
}

export default PageIndicator;
