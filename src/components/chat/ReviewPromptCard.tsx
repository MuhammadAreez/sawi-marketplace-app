import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { Listing } from '../../types/listing';
import { Button, Text } from '../common';

type Props = {
  listing: Listing;
  sellerFirstName: string;
  onNotNow: () => void;
  onRate: () => void;
  onDidNotBuy: () => void;
};

/** Asks the buyer to review a deal the seller marked as sold to them. */
export function ReviewPromptCard({
  listing,
  sellerFirstName,
  onNotNow,
  onRate,
  onDidNotBuy,
}: Props) {
  return (
    <View className="gap-[18px] rounded-lg border border-borderTertiary2 bg-bgTertiary4 p-[15px]">
      <View className="flex-row items-center gap-3">
        <Image
          source={listing.photos[0]}
          className="h-12 w-12 rounded-[9.14px] border-[1.14px] border-borderChip"
        />
        <View className="flex-1">
          <Text variant="h3">{`How Was Your Deal With ${sellerFirstName}?`}</Text>
          <Text variant="body2">
            {`Rate your purchase. Your review appears on ${sellerFirstName}'s profile.`}
          </Text>
        </View>
      </View>
      <View className="flex-row gap-3">
        <View className="flex-1">
          <Button variant="outline" label="Not now" onPress={onNotNow} />
        </View>
        <View className="flex-1">
          <Button label="Rate now" onPress={onRate} />
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        hitSlop={{ top: 12, bottom: 12 }}
        onPress={onDidNotBuy}
        className="items-center active:opacity-70"
      >
        <Text variant="button">I didn't buy this item</Text>
      </Pressable>
    </View>
  );
}

export default ReviewPromptCard;
