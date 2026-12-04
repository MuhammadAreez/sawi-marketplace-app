import React, { memo } from 'react';
import { Image, View } from 'react-native';
import { ShieldCheckIcon } from '../../../assets/icons';
import { Review } from '../../types/profile';
import { formatRelativeDate } from '../../utils/format';
import { StarRating, Text } from '../common';

function ReviewItemComponent({ review }: { review: Review }) {
  return (
    <View className="gap-1.5 border-t-[0.667px] border-borderTertiary2 px-5 pb-4 pt-[16.667px]">
      <View className="flex-row items-center gap-2.5">
        <Image
          source={review.author.avatar}
          className="h-9 w-9 rounded-full border border-borderTertiary2"
        />
        <View className="flex-1 gap-1">
          <Text variant="h4">{review.author.name}</Text>
          <Text variant="inputData" tone="faint">
            {formatRelativeDate(review.createdAt)}
          </Text>
        </View>
      </View>
      <View className="pt-1">
        <StarRating rating={review.rating} size={14} gap={2} />
      </View>
      {review.isVerifiedPurchase ? (
        <View className="flex-row items-center gap-[5px] pt-1">
          <ShieldCheckIcon width={14} height={14} />
          <Text variant="author" tone="tertiary">
            Verified purchase
          </Text>
          <Text
            variant="author"
            tone="muted"
            numberOfLines={1}
            className="flex-shrink"
          >
            {`· ${review.listingTitle}`}
          </Text>
        </View>
      ) : null}
      <Text variant="reviewBody" tone="soft">
        {review.body}
      </Text>
    </View>
  );
}

export const ReviewItem = memo(ReviewItemComponent);

export default ReviewItem;
