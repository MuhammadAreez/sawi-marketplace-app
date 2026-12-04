import React from 'react';
import { Image, ImageSourcePropType, Pressable, View } from 'react-native';
import { ChevronRightIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';
import { formatCount, formatListingCount } from '../../utils/format';
import { Text } from '../common';

type Props = {
  name: string;
  image?: ImageSourcePropType;
  /** Omitted where counts don't matter, such as when posting. */
  listingCount?: number;
  onPress: () => void;
};

export function SubcategoryRow({ name, image, listingCount, onPress }: Props) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        listingCount === undefined
          ? name
          : `${name}, ${formatListingCount(listingCount)}`
      }
      onPress={onPress}
      className="flex-row items-center gap-3.5 border-b border-borderTertiary2 px-1 py-3 active:opacity-70"
    >
      <View className="h-[46px] w-[46px] overflow-hidden rounded-xl border border-borderTertiary2 bg-bgTertiary4">
        {image ? <Image source={image} className="h-full w-full" /> : null}
      </View>
      <Text variant="h4" className="flex-1">
        {name}
      </Text>
      {listingCount === undefined ? null : (
        <Text variant="count" tone="muted" className="pr-1">
          {formatCount(listingCount)}
        </Text>
      )}
      <ChevronRightIcon width={14} height={14} color={colors.ICON_MUTED} />
    </Pressable>
  );
}

export default SubcategoryRow;
