import React from 'react';
import { View } from 'react-native';
import { LogoFull } from '../../../assets/icons';
import { useTheme } from '../../theme';

export function SplashScreen() {
  const { scheme, colors } = useTheme();
  const isDark = scheme === 'dark';
  const size = isDark ? 390 : 340;

  return (
    <View
      className={`flex-1 items-center justify-center ${
        isDark ? 'bg-maroon' : 'bg-bgSecondary'
      }`}
    >
      <LogoFull
        width={size}
        height={size}
        color={isDark ? colors.GOLD : colors.GOLD_ALT}
      />
    </View>
  );
}

export default SplashScreen;
