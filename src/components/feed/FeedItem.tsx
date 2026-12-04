import React, { memo, useState } from 'react';
import { View } from 'react-native';
import { useListingLike } from '../../hooks/feed/useListingLike';
import { Listing } from '../../types/listing';
import { Text } from '../common';
import { ActionRail } from './ActionRail';
import { BottomScrim } from './BottomScrim';
import { ListingSummary } from './ListingSummary';
import { PhotoPager } from './PhotoPager';

export type FeedItemAction =
  | 'details'
  | 'comments'
  | 'share'
  | 'listingOptions';

const CONTENT_GAP = 12;
const SCRIM_TOP_PADDING = 90;

type Props = {
  listing: Listing;
  width: number;
  height: number;
  bottomInset: number;
  onAction: (action: FeedItemAction, listing: Listing) => void;
};

function FeedItemComponent({
  listing,
  width,
  height,
  bottomInset,
  onAction,
}: Props) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const like = useListingLike(listing);

  return (
    <View style={{ width, height }} className="bg-black">
      <PhotoPager
        photos={listing.photos}
        width={width}
        height={height}
        onIndexChange={setPhotoIndex}
      />
      <View
        pointerEvents="box-none"
        style={{
          paddingTop: SCRIM_TOP_PADDING,
          paddingBottom: bottomInset + CONTENT_GAP,
        }}
        className="absolute bottom-0 left-0 right-0 px-4"
      >
        <BottomScrim />
        <View className="flex-row items-end justify-between">
          <ListingSummary
            listing={listing}
            onShowDetails={() => onAction('details', listing)}
          />
          <ActionRail
            likeCount={like.likeCount}
            isLiked={like.isLiked}
            commentCount={listing.commentCount}
            onLike={like.toggle}
            onComments={() => onAction('comments', listing)}
            onShare={() => onAction('share', listing)}
            onMore={() => onAction('listingOptions', listing)}
          />
        </View>
      </View>
      {listing.photos.length > 1 ? (
        <View
          pointerEvents="none"
          style={{ bottom: bottomInset + CONTENT_GAP }}
          className="absolute h-7 w-[38.77px] items-center justify-center self-center rounded-[14.685px] bg-white/10"
        >
          <Text variant="counter" tone="white">
            {`${photoIndex + 1}/${listing.photos.length}`}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

export const FeedItem = memo(FeedItemComponent);

export default FeedItem;
