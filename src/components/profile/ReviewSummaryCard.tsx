import React from 'react';
import { View } from 'react-native';
import { ReviewSummary } from '../../types/profile';
import { StarRating, Text } from '../common';

/** The star fills 71% of its icon box; the design's 7.44pt stars sit 13.44pt apart. */
const SMALL_STAR = 7.44 / 0.71;
const SMALL_STAR_GAP = 13.44 - SMALL_STAR;

/** Big average with stars, and a bar per star level. */
export function ReviewSummaryCard({ summary }: { summary: ReviewSummary }) {
  const levels = [5, 4, 3, 2, 1];

  return (
    <View className="flex-row items-start gap-5 px-5 pb-3.5 pt-3.5">
      <View className="w-24 gap-1">
        <Text variant="h1">{summary.average.toFixed(1)}</Text>
        <StarRating
          rating={summary.average}
          size={SMALL_STAR}
          gap={SMALL_STAR_GAP}
        />
        <Text variant="inputData" tone="disabled">
          {`${summary.total} reviews`}
        </Text>
      </View>
      <View className="flex-1 gap-1.5">
        {levels.map(level => {
          const count = summary.distribution[level - 1];
          const share = summary.total ? count / summary.total : 0;
          return (
            <View
              key={level}
              accessible
              accessibilityLabel={`${level} stars: ${count}`}
              className="flex-row items-center gap-2"
            >
              <Text variant="inputData" className="w-4 text-right">
                {level}
              </Text>
              <View className="h-1.5 flex-1 overflow-hidden rounded-[3px] bg-bgDisable">
                <View
                  style={{ width: `${share * 100}%` }}
                  className="h-full rounded-[3px] bg-bgTertiary2"
                />
              </View>
              <Text variant="inputData" className="w-[22px] text-right">
                {count}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export default ReviewSummaryCard;
