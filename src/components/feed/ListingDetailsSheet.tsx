import React from 'react';
import { useBottomSheet } from '@gorhom/bottom-sheet';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { ArrowDownIcon, ChevronRightIcon } from '../../../assets/icons';
import { CONDITION_LABEL } from '../../content/listing';
import { Listing } from '../../types/listing';
import { BottomSheet, Button, Text } from '../common';

function DetailsHeader() {
  const { close } = useBottomSheet();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Hide details"
      onPress={() => close()}
      className="flex-row items-center justify-between"
    >
      <Text variant="h3">Listing Details</Text>
      <ArrowDownIcon width={24} height={24} style={styles.flip} />
    </Pressable>
  );
}

type Props = {
  listing: Listing;
  onDismiss: () => void;
  onMessage: () => void;
  onViewSeller?: () => void;
};

export function ListingDetailsSheet({
  listing,
  onDismiss,
  onMessage,
  onViewSeller,
}: Props) {
  const { seller } = listing;

  return (
    <BottomSheet onDismiss={onDismiss}>
      <DetailsHeader />
      <View className="gap-3.5">
        <Pressable
          accessibilityRole="button"
          disabled={!onViewSeller}
          onPress={onViewSeller}
          className="flex-row items-center gap-3 rounded-lg border border-borderTertiary bg-bgTertiary4 p-3"
        >
          <Image
            source={seller.avatar}
            className="h-[42px] w-[42px] rounded-full border-[1.5px] border-white/[0.14]"
          />
          <View className="flex-1 gap-1">
            <Text variant="h4">{seller.name}</Text>
            <Text variant="inputData" tone="star">
              {`★ ${seller.rating.toFixed(1)}`}
              <Text variant="inputData" tone="disabled">
                {` (${seller.reviewCount} reviews) · View Profile`}
              </Text>
            </Text>
          </View>
          <ChevronRightIcon width={24} height={24} />
        </Pressable>
        <Text variant="body2">{listing.description}</Text>
        <View className="flex-row items-center gap-2">
          <Text variant="inputTag">Condition:</Text>
          <View className="w-12 items-center rounded-full bg-bgTertiary2 px-[7.742px] py-[6.194px]">
            <Text variant="chipSmall" tone="contrast">
              {CONDITION_LABEL[listing.condition]}
            </Text>
          </View>
        </View>
      </View>
      <View className="border-t border-white/[0.14] pt-3.5">
        <Button label="Message" onPress={onMessage} />
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  flip: { transform: [{ rotate: '180deg' }] },
});

export default ListingDetailsSheet;
