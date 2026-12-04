import React from 'react';
import { Image, ImageSourcePropType, Pressable, View } from 'react-native';
import { ChevronRightIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';
import { Text } from '../common';

type Props = {
  name: string;
  image?: ImageSourcePropType;
  subcategoryCount: number;
  onPress: () => void;
};

export function CategoryRow({ name, image, subcategoryCount, onPress }: Props) {
  const { colors } = useTheme();
  const countLabel = `${subcategoryCount} ${
    subcategoryCount === 1 ? 'subcategory' : 'subcategories'
  }`;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}, ${countLabel}`}
      onPress={onPress}
      className="flex-row items-center gap-3.5 border-b border-borderChip px-0.5 py-3 active:opacity-70"
    >
      <View className="h-[42px] w-[42px] overflow-hidden rounded-xl border border-borderChip bg-bgTertiary4">
        {image ? <Image source={image} className="h-full w-full" /> : null}
      </View>
      <Text variant="h4" className="flex-1">
        {name}
      </Text>
      <Text variant="count">{countLabel}</Text>
      <ChevronRightIcon width={16} height={16} color={colors.TEXT_PRIMARY} />
    </Pressable>
  );
}

export default CategoryRow;
