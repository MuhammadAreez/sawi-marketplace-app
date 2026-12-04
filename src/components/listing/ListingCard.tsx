import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { MoreVerticalIcon } from '../../../assets/icons';
import { Listing } from '../../types/listing';
import { formatPrice } from '../../utils/format';
import { Text } from '../common';

type Props = {
  listing: Listing;
  width: number;
  height: number;
  onPress: (listing: Listing) => void;
  /** Adds a ⋮ button in the corner for the owner's actions. */
  onMore?: (listing: Listing) => void;
};

function ListingCardComponent({
  listing,
  width,
  height,
  onPress,
  onMore,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${listing.title}, ${formatPrice(listing.price)}`}
      onPress={() => onPress(listing)}
      style={{ width, height }}
      className="justify-end overflow-hidden rounded-[14px] border-[0.5px] border-white/[0.12] active:opacity-80"
    >
      <Image
        source={listing.photos[0]}
        resizeMode="cover"
        style={styles.photo}
      />
      <View style={StyleSheet.absoluteFill} className="bg-black/50" />
      <View className="gap-1 p-2.5">
        <Text variant="h4" tone="white" numberOfLines={1}>
          {listing.title}
        </Text>
        <Text variant="priceTag" tone="gold">
          {formatPrice(listing.price)}
        </Text>
      </View>
      {onMore ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Options for ${listing.title}`}
          hitSlop={8}
          onPress={() => onMore(listing)}
          className="absolute right-[9.5px] top-[8.5px] h-7 w-7 items-center justify-center rounded-full border-[0.609px] border-white/[0.14] bg-white/10"
        >
          <MoreVerticalIcon width={12} height={12} />
        </Pressable>
      ) : null}
    </Pressable>
  );
}

export const ListingCard = memo(ListingCardComponent);

const styles = StyleSheet.create({
  photo: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
});

export default ListingCard;
