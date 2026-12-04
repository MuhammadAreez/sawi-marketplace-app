import React, { useCallback } from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SearchIcon } from '../../../assets/icons';
import { AuthBackground } from '../../components/auth';
import {
  CategoryChip,
  CircleButton,
  RetryMessage,
} from '../../components/common';
import { ListingGrid } from '../../components/listing/ListingGrid';
import { useTabBarHeight } from '../../components/navigation';
import { AppliedFilters, NoResults } from '../../components/search';
import { CATEGORIES, findSubcategory } from '../../content/categories';
import { DEFAULT_FILTERS } from '../../content/search';
import { useSearchResults } from '../../hooks/search/useSearchResults';
import { CategoriesStackScreenProps } from '../../routes/types';
import { useFeedStore } from '../../store/feedStore';
import { useTheme } from '../../theme';
import { Listing } from '../../types/listing';

type Props = CategoriesStackScreenProps<'CategoryListings'>;

const ROW_TOP_GAP = 4;
const EMPTY_TOP_PADDING = 150;

export function CategoryListingsScreen({ navigation, route }: Props) {
  const { categoryId, subcategoryId } = route.params;
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const tabBarHeight = useTabBarHeight();
  const setFeedCategory = useFeedStore(s => s.setCategory);
  const subcategory = findSubcategory(subcategoryId ?? null);

  const results = useSearchResults({
    text: '',
    categoryId,
    subcategoryId: subcategoryId ?? null,
    filters: DEFAULT_FILTERS,
  });

  const openListing = useCallback(
    (_listing: Listing, index: number) =>
      navigation.navigate('ListingViewer', {
        listings: results.listings,
        index,
      }),
    [navigation, results.listings],
  );

  const showForYou = () => {
    setFeedCategory(null);
    navigation.navigate('Home', { screen: 'Feed' });
  };

  // The open category sits right after "For You" so it is always in view.
  const chipOrder = [
    ...CATEGORIES.filter(category => category.id === categoryId),
    ...CATEGORIES.filter(category => category.id !== categoryId),
  ];

  const clearSubcategory = () =>
    navigation.setParams({ subcategoryId: undefined });

  const renderResults = () => {
    if (results.isLoading) {
      return (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={colors.TEXT_TERTIARY} />
        </View>
      );
    }
    if (results.isError) {
      return (
        <View style={{ paddingTop: EMPTY_TOP_PADDING }}>
          <RetryMessage
            message="We couldn't load these listings."
            onRetry={results.retry}
          />
        </View>
      );
    }
    if (results.listings.length === 0) {
      return (
        <View style={{ paddingTop: EMPTY_TOP_PADDING }}>
          <NoResults
            title="No Listings Yet"
            message="Nothing is for sale here right now. Check back soon or try another category."
          />
        </View>
      );
    }
    return (
      <ListingGrid
        listings={results.listings}
        onPressListing={openListing}
        onEndReached={results.loadMore}
        isFetchingMore={results.isFetchingMore}
        bottomInset={tabBarHeight + 16}
      />
    );
  };

  return (
    <AuthBackground>
      <View style={{ paddingTop: insets.top + ROW_TOP_GAP }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="items-center gap-3 px-4"
        >
          <CategoryChip label="For You" size="md" onPress={showForYou} />
          {chipOrder.map(category => (
            <CategoryChip
              key={category.id}
              label={category.name}
              size="md"
              isActive={category.id === categoryId}
              onPress={() =>
                navigation.setParams({
                  categoryId: category.id,
                  subcategoryId: undefined,
                })
              }
            />
          ))}
          <CircleButton
            accessibilityLabel="Search"
            onPress={() => navigation.navigate('Home', { screen: 'Search' })}
          >
            <SearchIcon width={16} height={16} color={colors.TEXT_PRIMARY} />
          </CircleButton>
        </ScrollView>
      </View>
      {subcategory ? (
        <AppliedFilters
          chips={[{ key: subcategory.id, label: subcategory.name }]}
          onRemove={clearSubcategory}
          onClearAll={clearSubcategory}
        />
      ) : null}
      <View className="flex-1">{renderResults()}</View>
    </AuthBackground>
  );
}

export default CategoryListingsScreen;
