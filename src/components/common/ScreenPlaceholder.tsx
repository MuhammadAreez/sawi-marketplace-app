import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from './Text';

type Props = {
  title: string;
  body?: string;
  children?: React.ReactNode;
};

/** Holds a screen's place in navigation until its design is built. */
export function ScreenPlaceholder({ title, body, children }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{ paddingTop: insets.top + 16 }}
      className="flex-1 gap-4 bg-bgSecondary px-4"
    >
      <Text variant="h2">{title}</Text>
      {body ? <Text variant="body2">{body}</Text> : null}
      {children}
    </View>
  );
}

export default ScreenPlaceholder;
