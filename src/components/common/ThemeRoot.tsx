import React from 'react';
import { StatusBar, View } from 'react-native';
import { themeVars, useScheme } from '../../theme';

export function ThemeRoot({ children }: { children: React.ReactNode }) {
  const scheme = useScheme();
  return (
    <View style={themeVars[scheme]} className="flex-1 bg-bgSecondary">
      <StatusBar
        barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
      />
      {children}
    </View>
  );
}

export default ThemeRoot;
