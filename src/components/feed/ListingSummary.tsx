import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { ArrowDownIcon } from '../../../assets/icons';
import { Listing } from '../../types/listing';
import { formatPrice, formatTimeAgo } from '../../utils/format';
import { Text } from '../common';

type Props = { listing: Listing; onShowDetails: () => void };

export function ListingSummary({ listing, onShowDetails }: Props) {
  return (
    <View className="flex-1 gap-1.5">
      <View className="flex-row items-center gap-2">
        <Image
          source={listing.seller.avatar}
          className="h-7 w-7 rounded-full border border-gold"
        />
        <Text variant="h4" tone="white">
          {listing.seller.name}
        </Text>
      </View>
      <Text variant="h2" tone="white">
        {listing.title}
      </Text>
      <Text variant="priceTag" tone="gold">
        {formatPrice(listing.price)}
      </Text>
      <Text variant="inputData" tone="overlayMuted">
        {`${listing.areaName} · ${formatTimeAgo(listing.createdAt)}`}
      </Text>
      <Pressable
        accessibilityRole="button"
        hitSlop={{ top: 12, bottom: 12 }}
        onPress={onShowDetails}
        className="flex-row items-center gap-[5px] self-start pt-0.5"
      >
        <ArrowDownIcon width={18} height={18} />
        <Text variant="inputData" tone="gold">
          Tap for details
        </Text>
      </Pressable>
    </View>
  );
}

export default ListingSummary;
