import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useTheme } from '../../theme';
import { Listing } from '../../types/listing';
import { ListingCard } from './ListingCard';

const CARD_RATIO = 243 / 173;

type Props = {
  listings: Listing[];
  onPressListing: (listing: Listing, index: number) => void;
  onEndReached?: () => void;
  isFetchingMore?: boolean;
  /** Space kept clear below the last row, e.g. for the tab bar. */
  bottomInset: number;
};

export const GRID_SIDE_PADDING = 16;
export const GRID_GAP = 12;

/** Card size for a two-column grid across the screen width. */
export function useGridCardSize() {
  const { width } = useWindowDimensions();
  const cardWidth = (width - GRID_SIDE_PADDING * 2 - GRID_GAP) / 2;
  return { cardWidth, cardHeight: cardWidth * CARD_RATIO };
}

/** Two-column photo grid of listings. */
export function ListingGrid({
  listings,
  onPressListing,
  onEndReached,
  isFetchingMore = false,
  bottomInset,
}: Props) {
  const { colors } = useTheme();
  const { cardWidth, cardHeight } = useGridCardSize();

  const renderItem: ListRenderItem<Listing> = useCallback(
    ({ item, index }) => (
      <ListingCard
        listing={item}
        width={cardWidth}
        height={cardHeight}
        onPress={listing => onPressListing(listing, index)}
      />
    ),
    [cardHeight, cardWidth, onPressListing],
  );

  return (
    <FlatList
      data={listings}
      keyExtractor={listing => listing.id}
      renderItem={renderItem}
      numColumns={2}
      columnWrapperStyle={styles.row}
      ListFooterComponent={
        isFetchingMore ? (
          <View className="py-4">
            <ActivityIndicator color={colors.TEXT_TERTIARY} />
          </View>
        ) : null
      }
      contentContainerStyle={[styles.content, { paddingBottom: bottomInset }]}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: GRID_SIDE_PADDING,
    paddingTop: 14,
    gap: GRID_GAP,
  },
  row: { gap: GRID_GAP },
});

export default ListingGrid;
