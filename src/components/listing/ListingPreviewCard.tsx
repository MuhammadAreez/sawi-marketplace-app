import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native';
import { formatPrice } from '../../utils/format';
import { BlackGradient, GradientStop, Text } from '../common';

const FADE: GradientStop[] = [
  { offset: 0, opacity: 1 },
  { offset: 1, opacity: 0 },
];

type Props = {
  cover: ImageSourcePropType;
  photoCount: number;
  title: string;
  price: number;
  /** Line under the price, e.g. "Downtown Dubai · Just now". */
  meta?: string;
};

/** Cover photo with title and price, as the listing will look to buyers. */
export function ListingPreviewCard({
  cover,
  photoCount,
  title,
  price,
  meta,
}: Props) {
  return (
    <View className="overflow-hidden rounded-xl border border-borderChip bg-surfaceChip pb-3.5">
      <View className="h-[210px]">
        <Image source={cover} resizeMode="cover" style={styles.photo} />
        <BlackGradient stops={FADE} />
        <View className="absolute left-2.5 top-2.5 rounded-[7px] border border-white/[0.16] bg-black/60 px-1.5 py-1">
          <Text variant="count" tone="white">
            {`Preview · 1/${photoCount}`}
          </Text>
        </View>
        <View className="absolute bottom-0 left-3.5 right-3.5 gap-0.5">
          <Text variant="h2" tone="white" numberOfLines={2}>
            {title}
          </Text>
          <Text variant="priceTag" tone="gold">
            {formatPrice(price)}
          </Text>
          {meta ? (
            <Text variant="count" tone="overlayMuted" numberOfLines={1}>
              {meta}
            </Text>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  photo: { position: 'absolute', width: '100%', height: '100%' },
});

export default ListingPreviewCard;
