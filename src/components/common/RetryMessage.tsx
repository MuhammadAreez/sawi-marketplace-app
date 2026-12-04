import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from './Text';

type Props = { message: string; onRetry: () => void };

/** Inline load failure with a retry link, for areas inside a screen or sheet. */
export function RetryMessage({ message, onRetry }: Props) {
  return (
    <View accessibilityRole="alert" className="items-center gap-1 px-4">
      <Text variant="body2" className="text-center">
        {message}
      </Text>
      <Pressable accessibilityRole="button" hitSlop={12} onPress={onRetry}>
        <Text variant="tag" tone="tertiary">
          Try again
        </Text>
      </Pressable>
    </View>
  );
}

export default RetryMessage;
