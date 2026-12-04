import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { formatListingCount } from '../../utils/format';
import { Text } from '../common';

type Props = {
  name: string;
  image?: ImageSourcePropType;
  /** Hidden until the count has loaded. */
  listingCount?: number;
  width: number;
  onPress: () => void;
};

export function CategoryCard({
  name,
  image,
  listingCount,
  width,
  onPress,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        listingCount === undefined
          ? name
          : `${name}, ${formatListingCount(listingCount)}`
      }
      onPress={onPress}
      style={{ width }}
      className="h-[152px] justify-end overflow-hidden rounded-[18px] border border-borderTertiary2 bg-bgTertiary4 active:opacity-80"
    >
      {image ? (
        <>
          <Image source={image} resizeMode="cover" style={styles.photo} />
          <View style={StyleSheet.absoluteFill} className="bg-black/[0.63]" />
        </>
      ) : null}
      <View className="gap-0.5 p-3">
        <Text variant="h4" tone={image ? 'white' : 'primary'}>
          {name}
        </Text>
        {listingCount === undefined ? null : (
          <Text variant="tag" tone="tertiary">
            {formatListingCount(listingCount)}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  photo: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
});

export default CategoryCard;
