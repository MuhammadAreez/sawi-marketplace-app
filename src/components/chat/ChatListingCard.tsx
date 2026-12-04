import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { ChevronRightIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';
import { Listing } from '../../types/listing';
import { formatPrice } from '../../utils/format';
import { Text } from '../common';

type Props = {
  listing: Listing;
  /** Opens the listing; without it the card is static. */
  onPress?: () => void;
};

/** The listing a chat is about; sold listings show "Sold" and a struck price. */
export function ChatListingCard({ listing, onPress }: Props) {
  const { colors } = useTheme();
  const isSold = listing.status === 'sold';

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${listing.title}, ${formatPrice(listing.price)}${
        isSold ? ', sold' : ''
      }`}
      disabled={!onPress}
      onPress={onPress}
      className="flex-row items-center gap-3 rounded-lg border border-borderTertiary bg-bgTertiary4 p-3 active:opacity-80"
    >
      <Image
        source={listing.photos[0]}
        className="h-[42px] w-[42px] rounded-lg border border-borderChip"
      />
      <View className="h-[38.67px] flex-1 justify-between">
        <Text variant="h4" numberOfLines={1}>
          {listing.title}
        </Text>
        <Text
          variant="priceTag"
          tone="tertiary"
          className={isSold ? 'line-through' : undefined}
        >
          {formatPrice(listing.price)}
        </Text>
      </View>
      {isSold ? (
        <Text variant="inputData" tone="tertiary">
          Sold
        </Text>
      ) : onPress ? (
        <ChevronRightIcon width={24} height={24} color={colors.TEXT_PRIMARY} />
      ) : null}
    </Pressable>
  );
}

export default ChatListingCard;
