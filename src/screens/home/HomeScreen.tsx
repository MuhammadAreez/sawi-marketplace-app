import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  FeedEmptyState,
  FeedErrorState,
  FeedHeader,
  FeedItem,
  FeedItemAction,
} from '../../components/feed';
import { ListingSheetHost } from '../../components/listing';
import { LocationSetToast, LocationSheet } from '../../components/location';
import { useTabBarHeight } from '../../components/navigation';
import { findCategory } from '../../content/categories';
import { useFeed } from '../../hooks/feed/useFeed';
import { useListingNavigation } from '../../hooks/listing/useListingNavigation';
import { useListingSheets } from '../../hooks/listing/useListingSheets';
import { LocationFlowMode } from '../../hooks/location/useLocationFlow';
import { HomeStackScreenProps } from '../../routes/types';
import { useFeedStore } from '../../store/feedStore';
import { useLocationStore } from '../../store/locationStore';
import { useTheme } from '../../theme';
import { Listing } from '../../types/listing';
import { Area } from '../../types/location';

type Props = HomeStackScreenProps<'Feed'>;

const LOAD_MORE_THRESHOLD = 2;

export function HomeScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const { colors } = useTheme();
  const tabBarHeight = useTabBarHeight();
  const categoryId = useFeedStore(s => s.categoryId);
  const setCategory = useFeedStore(s => s.setCategory);
  const feed = useFeed(categoryId);

  const hasArea = useLocationStore(s => s.areaId !== null);
  const [locationMode, setLocationMode] = useState<LocationFlowMode | null>(
    hasArea ? null : 'firstTime',
  );
  const [confirmedArea, setConfirmedArea] = useState<Area | null>(null);
  const { sheet, setSheet, dialog, setDialog } = useListingSheets();
  const listingNavigation = useListingNavigation();

  const handleAreaConfirmed = useCallback((area: Area) => {
    setLocationMode(null);
    setConfirmedArea(area);
  }, []);

  const hideToast = useCallback(() => setConfirmedArea(null), []);

  const openListingSheet = useCallback(
    (type: FeedItemAction, listing: Listing) => setSheet({ type, listing }),
    [setSheet],
  );

  const openCategories = () =>
    navigation.navigate('Categories', { screen: 'CategoryList' });

  const renderFeed = () => {
    if (feed.isLoading) {
      return (
        <View className="flex-1 items-center justify-center bg-bgSecondary">
          <ActivityIndicator color={colors.TEXT_TERTIARY} />
        </View>
      );
    }
    if (feed.isError) return <FeedErrorState onRetry={feed.retry} />;
    if (feed.listings.length === 0) {
      return (
        <FeedEmptyState
          categoryName={findCategory(categoryId)?.name ?? 'Your Area'}
          onBrowse={openCategories}
        />
      );
    }
    return (
      <FlatList
        data={feed.listings}
        keyExtractor={listing => listing.id}
        renderItem={({ item }) => (
          <FeedItem
            listing={item}
            width={width}
            height={height}
            bottomInset={tabBarHeight}
            onAction={openListingSheet}
          />
        )}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
        getItemLayout={(_, index) => ({
          length: height,
          offset: height * index,
          index,
        })}
        onEndReached={feed.loadMore}
        onEndReachedThreshold={LOAD_MORE_THRESHOLD}
        windowSize={3}
      />
    );
  };

  return (
    <View className="flex-1 bg-black">
      {renderFeed()}
      <FeedHeader
        selectedCategoryId={categoryId}
        onSelectCategory={setCategory}
        onMoreCategories={openCategories}
        onSearch={() => navigation.navigate('Search')}
        onLocation={() => setLocationMode('change')}
      />
      <ListingSheetHost
        sheet={sheet}
        dialog={dialog}
        onSheetChange={setSheet}
        onDialogChange={setDialog}
        {...listingNavigation}
      />
      {locationMode ? (
        <LocationSheet
          key={locationMode}
          mode={locationMode}
          onConfirmed={handleAreaConfirmed}
          onDismiss={
            locationMode === 'change' ? () => setLocationMode(null) : undefined
          }
        />
      ) : null}
      {confirmedArea ? (
        <LocationSetToast areaName={confirmedArea.name} onHide={hideToast} />
      ) : null}
    </View>
  );
}

export default HomeScreen;
