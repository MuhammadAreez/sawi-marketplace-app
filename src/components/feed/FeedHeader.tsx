import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LocationIcon, SearchIcon } from '../../../assets/icons';
import {
  CATEGORIES,
  Category,
  FEED_CHIP_COUNT,
  findCategory,
} from '../../content/categories';
import { useTheme } from '../../theme';
import { CategoryChip, CircleButton } from '../common';

const TOP_GAP = 3;

/** A category picked from behind "+N" takes the last chip slot so it shows as active. */
const visibleChips = (selectedId: string | null): Category[] => {
  const chips = CATEGORIES.slice(0, FEED_CHIP_COUNT);
  const selected = findCategory(selectedId);
  if (!selected || chips.includes(selected)) return chips;
  return [...chips.slice(0, -1), selected];
};

type Props = {
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
  onMoreCategories: () => void;
  onSearch: () => void;
  onLocation: () => void;
};

export function FeedHeader({
  selectedCategoryId,
  onSelectCategory,
  onMoreCategories,
  onSearch,
  onLocation,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const chips = visibleChips(selectedCategoryId);
  const hiddenCount = CATEGORIES.length - FEED_CHIP_COUNT;

  return (
    <View
      pointerEvents="box-none"
      style={{ paddingTop: insets.top + TOP_GAP }}
      className="absolute left-4 right-4 top-0 flex-row items-center justify-between"
    >
      <CategoryChip
        label="For You"
        isActive={selectedCategoryId === null}
        onPress={() => onSelectCategory(null)}
      />
      {chips.map(category => (
        <CategoryChip
          key={category.id}
          label={category.name}
          isActive={selectedCategoryId === category.id}
          onPress={() => onSelectCategory(category.id)}
        />
      ))}
      <CategoryChip
        label={`+${hiddenCount}`}
        isWide
        onPress={onMoreCategories}
      />
      <CircleButton accessibilityLabel="Search" onPress={onSearch}>
        <SearchIcon width={16} height={16} color={colors.TEXT_PRIMARY} />
      </CircleButton>
      <CircleButton accessibilityLabel="Change location" onPress={onLocation}>
        <LocationIcon width={20} height={20} color={colors.TEXT_PRIMARY} />
      </CircleButton>
    </View>
  );
}

export default FeedHeader;
