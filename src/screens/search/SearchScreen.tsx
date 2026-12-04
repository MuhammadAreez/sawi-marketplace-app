import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthBackground } from '../../components/auth';
import { RetryMessage } from '../../components/common';
import { ListingGrid } from '../../components/listing/ListingGrid';
import { useTabBarHeight } from '../../components/navigation';
import {
  AppliedFilters,
  FiltersSheet,
  NoResults,
  SearchBar,
  SearchPill,
  SearchSection,
  SuggestionList,
} from '../../components/search';
import { useSearchFilters } from '../../hooks/search/useSearchFilters';
import { useSearchResults } from '../../hooks/search/useSearchResults';
import { useSearchSession } from '../../hooks/search/useSearchSession';
import { useSearchSuggestions } from '../../hooks/search/useSearchSuggestions';
import { useTrendingSearches } from '../../hooks/search/useTrendingSearches';
import { HomeStackScreenProps } from '../../routes/types';
import { useRecentSearchStore } from '../../store/recentSearchStore';
import { useTheme } from '../../theme';
import { Listing } from '../../types/listing';

type Props = HomeStackScreenProps<'Search'>;

const BAR_TOP_GAP = 4;
const CONTENT_GAP = 6;
/** Keeps the empty state where the design places it, above centre. */
const EMPTY_TOP_PADDING = 170;

export function SearchScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const tabBarHeight = useTabBarHeight();
  const session = useSearchSession();
  const filters = useSearchFilters();
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const recent = useRecentSearchStore(s => s.queries);
  const removeRecent = useRecentSearchStore(s => s.remove);
  const clearRecent = useRecentSearchStore(s => s.clear);
  const trending = useTrendingSearches();
  const suggestions = useSearchSuggestions(
    session.mode === 'typing' ? session.text : '',
  );

  const criteria = {
    text: session.submitted ?? '',
    categoryId: null,
    subcategoryId: null,
    filters: filters.filters,
  };
  const results = useSearchResults(criteria, session.mode === 'results');

  const openListing = useCallback(
    (_listing: Listing, index: number) =>
      navigation.navigate('ListingViewer', {
        listings: results.listings,
        index,
      }),
    [navigation, results.listings],
  );

  const openFilters = () => {
    Keyboard.dismiss();
    setIsFiltersOpen(true);
  };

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
            message="We couldn't load results. Check your connection and try again."
            onRetry={results.retry}
          />
        </View>
      );
    }
    if (results.listings.length === 0) {
      return (
        <View style={{ paddingTop: EMPTY_TOP_PADDING }}>
          <NoResults
            title={
              session.submitted
                ? `No Results For "${session.submitted}"`
                : 'No Results'
            }
            message="Try different keywords, or browse by category instead."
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

  const renderBody = () => {
    switch (session.mode) {
      case 'typing':
        return (
          <SuggestionList
            query={session.text}
            suggestions={suggestions}
            onPick={session.submit}
          />
        );
      case 'results':
        return (
          <>
            <AppliedFilters
              chips={filters.chips}
              onRemove={filters.remove}
              onClearAll={filters.clear}
            />
            {renderResults()}
          </>
        );
      case 'idle':
        return (
          <ScrollView
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            contentContainerClassName="gap-2.5 px-4"
            contentContainerStyle={{ paddingBottom: tabBarHeight }}
          >
            {recent.length > 0 ? (
              <SearchSection
                title="Recent Searches"
                actionLabel="Clear All"
                onAction={clearRecent}
              >
                {recent.map(query => (
                  <SearchPill
                    key={query}
                    label={query}
                    onPress={() => session.submit(query)}
                    onRemove={() => removeRecent(query)}
                  />
                ))}
              </SearchSection>
            ) : null}
            {trending.length > 0 ? (
              <SearchSection title="Trending Now">
                {trending.map(query => (
                  <SearchPill
                    key={query}
                    label={query}
                    onPress={() => session.submit(query)}
                  />
                ))}
              </SearchSection>
            ) : null}
          </ScrollView>
        );
    }
  };

  return (
    <AuthBackground>
      <Pressable
        accessible={false}
        onPress={Keyboard.dismiss}
        style={{ paddingTop: insets.top + BAR_TOP_GAP }}
        className="flex-1"
      >
        <SearchBar
          value={session.text}
          onChangeText={session.changeText}
          onSubmit={() => session.submit()}
          onFilters={openFilters}
          hasActiveFilters={filters.chips.length > 0}
          autoFocus
        />
        <View style={{ marginTop: CONTENT_GAP }} className="flex-1">
          {renderBody()}
        </View>
      </Pressable>
      {isFiltersOpen ? (
        <FiltersSheet
          baseCriteria={{
            text: session.submitted ?? session.text.trim(),
            categoryId: null,
            subcategoryId: null,
          }}
          filters={filters.filters}
          onApply={next => {
            filters.apply(next);
            session.showResults();
            setIsFiltersOpen(false);
          }}
          onDismiss={() => setIsFiltersOpen(false)}
        />
      ) : null}
    </AuthBackground>
  );
}

export default SearchScreen;
