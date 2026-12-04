import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
  View,
} from 'react-native';
import {
  useFavorites,
  useProfileListings,
  useReviews,
} from '../../hooks/profile/useProfile';
import { useTheme } from '../../theme';
import { firstName } from '../../utils/format';
import { Listing, ListingStatus } from '../../types/listing';
import { Review, ReviewSummary, UserProfile } from '../../types/profile';
import { RetryMessage, SegmentTab, SegmentTabs } from '../common';
import { ListingCard } from '../listing/ListingCard';
import { GRID_GAP, useGridCardSize } from '../listing/ListingGrid';
import { ListingStatusChips } from './ListingStatusChips';
import { ProfileEmptyState } from './ProfileEmptyState';
import { ReviewItem } from './ReviewItem';
import { ReviewSummaryCard } from './ReviewSummaryCard';

export type ProfileTab = 'listings' | 'reviews' | 'favorites';

type Props = {
  profile: UserProfile;
  isOwn: boolean;
  header: React.ReactElement;
  tab: ProfileTab;
  onTabChange: (tab: ProfileTab) => void;
  /** The owner filters their listings by status; others only see active. */
  status?: ListingStatus;
  onStatusChange?: (status: ListingStatus) => void;
  onOpenListing: (listings: Listing[], index: number) => void;
  onListingMore?: (listing: Listing) => void;
  bottomInset: number;
};

/** Everything under the tabs is one list so the tab row can stick. */
type Row =
  | { type: 'tabs' }
  | { type: 'listings'; key: string; items: Listing[]; startIndex: number }
  | { type: 'summary'; summary: ReviewSummary }
  | { type: 'review'; review: Review }
  | { type: 'loading' }
  | { type: 'error'; message: string; retry: () => void }
  | { type: 'empty'; badge: 'box' | 'star'; title: string; message: string };

const TABS_ROW: Row = { type: 'tabs' };
/** Index 0 is the profile header (the list header); the tab row follows. */
const STICKY_TABS = [1];
const GRID_TOP_GAP = 14;

const LISTING_EMPTY: Record<ListingStatus, { title: string; message: string }> =
  {
    active: {
      title: 'No Active Listings',
      message: 'Post something with the + button to start selling.',
    },
    removed: {
      title: 'No Removed Listings',
      message: 'Listings taken down by our team appear here.',
    },
    sold: {
      title: 'No Sold Listings',
      message: 'Listings you mark as sold appear here.',
    },
  };

const toGridRows = (listings: Listing[]): Row[] => {
  const rows: Row[] = [];
  for (let start = 0; start < listings.length; start += 2) {
    const items = listings.slice(start, start + 2);
    rows.push({
      type: 'listings',
      key: items.map(item => item.id).join('|'),
      items,
      startIndex: start,
    });
  }
  return rows;
};

const rowKey = (row: Row) => {
  switch (row.type) {
    case 'listings':
      return row.key;
    case 'review':
      return row.review.id;
    default:
      return row.type;
  }
};

/**
 * The tabbed part of a profile. The profile header scrolls away while the tab
 * row (and the owner's status chips) stays pinned to the top.
 */
export function ProfileSections({
  profile,
  isOwn,
  header,
  tab,
  onTabChange,
  status,
  onStatusChange,
  onOpenListing,
  onListingMore,
  bottomInset,
}: Props) {
  const { colors } = useTheme();
  const { cardWidth, cardHeight } = useGridCardSize();
  const listingStatus = status ?? 'active';
  const listings = useProfileListings(profile.id, listingStatus);
  const reviews = useReviews(profile.id);
  const favorites = useFavorites();

  const tabs: SegmentTab<ProfileTab>[] = [
    { key: 'listings', label: isOwn ? 'Listings' : 'Active Listings' },
    { key: 'reviews', label: 'Reviews', count: profile.reviewCount },
  ];
  if (isOwn) {
    tabs.push({
      key: 'favorites',
      label: 'Favorites',
      count: favorites.listings.length,
    });
  }

  const reviewRows = (): Row[] => {
    if (reviews.isLoading) return [{ type: 'loading' }];
    if (reviews.isError || !reviews.reviews) {
      return [
        {
          type: 'error',
          message: "We couldn't load reviews.",
          retry: reviews.retry,
        },
      ];
    }
    const { summary, items } = reviews.reviews;
    if (summary.total === 0) {
      return [
        {
          type: 'empty',
          badge: 'star',
          title: 'No Reviews Yet',
          message: `Reviews appear here after a buyer completes a deal with ${
            isOwn ? 'you' : firstName(profile.name)
          }.`,
        },
      ];
    }
    return [
      { type: 'summary', summary },
      ...items.map(review => ({ type: 'review' as const, review })),
    ];
  };

  const source = tab === 'favorites' ? favorites : listings;

  const listingRows = (): Row[] => {
    if (source.isLoading) return [{ type: 'loading' }];
    if (source.isError) {
      return [
        {
          type: 'error',
          message: "We couldn't load these listings.",
          retry: source.retry,
        },
      ];
    }
    if (source.listings.length > 0) return toGridRows(source.listings);
    const empty =
      tab === 'favorites'
        ? {
            title: 'Nothing Saved Yet',
            message: 'Tap the heart on any listing to keep it here for later.',
          }
        : isOwn
        ? LISTING_EMPTY[listingStatus]
        : {
            title: 'No Active Listings',
            message: `${firstName(
              profile.name,
            )} doesn't have anything for sale right now. Check back later.`,
          };
    return [{ type: 'empty', badge: 'box', ...empty }];
  };

  const rows: Row[] = [
    TABS_ROW,
    ...(tab === 'reviews' ? reviewRows() : listingRows()),
  ];

  const renderRow: ListRenderItem<Row> = ({ item: row, index }) => {
    switch (row.type) {
      case 'tabs':
        return (
          <View className="bg-bgSecondary">
            <SegmentTabs tabs={tabs} activeKey={tab} onChange={onTabChange} />
            {onStatusChange && tab === 'listings' ? (
              <ListingStatusChips
                value={listingStatus}
                onChange={onStatusChange}
              />
            ) : null}
          </View>
        );
      case 'listings':
        return (
          <View
            style={{
              gap: GRID_GAP,
              paddingTop: index === 1 ? GRID_TOP_GAP : GRID_GAP,
            }}
            className="flex-row px-4"
          >
            {row.items.map((listing, offset) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                width={cardWidth}
                height={cardHeight}
                onPress={() =>
                  onOpenListing(source.listings, row.startIndex + offset)
                }
                onMore={tab === 'listings' ? onListingMore : undefined}
              />
            ))}
          </View>
        );
      case 'summary':
        return <ReviewSummaryCard summary={row.summary} />;
      case 'review':
        return <ReviewItem review={row.review} />;
      case 'loading':
        return (
          <View className="items-center pt-10">
            <ActivityIndicator color={colors.TEXT_TERTIARY} />
          </View>
        );
      case 'error':
        return (
          <View className="pt-10">
            <RetryMessage message={row.message} onRetry={row.retry} />
          </View>
        );
      case 'empty':
        return (
          <ProfileEmptyState
            badge={row.badge}
            title={row.title}
            message={row.message}
          />
        );
    }
  };

  return (
    <FlatList
      data={rows}
      keyExtractor={rowKey}
      renderItem={renderRow}
      ListHeaderComponent={header}
      stickyHeaderIndices={STICKY_TABS}
      contentContainerStyle={{ paddingBottom: bottomInset }}
      showsVerticalScrollIndicator={false}
    />
  );
}

export default ProfileSections;
