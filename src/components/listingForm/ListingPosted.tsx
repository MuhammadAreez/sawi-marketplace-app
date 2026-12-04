import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, SuccessBadge, Text } from '../common';

const BOTTOM_GAP = 20;

type Props = {
  onPostAnother: () => void;
  onDone: () => void;
};

export function ListingPosted({ onPostAnother, onDone }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 px-5"
      style={{
        paddingTop: insets.top,
        paddingBottom: Math.max(insets.bottom, BOTTOM_GAP),
      }}
    >
      <View className="flex-1 items-center justify-center gap-2">
        <SuccessBadge />
        <Text variant="h2" accessibilityRole="header" className="text-center">
          Your Listing Is Live!
        </Text>
        <Text variant="body2" className="w-[274px] text-center">
          Buyers can now find it in the feed and message you.
        </Text>
      </View>
      <View className="gap-2.5 pt-6">
        <Button label="Add Another Post" onPress={onPostAnother} />
        <Button variant="outline" label="Back to Home" onPress={onDone} />
      </View>
    </View>
  );
}

export default ListingPosted;
