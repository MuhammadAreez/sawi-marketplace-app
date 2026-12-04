import React from 'react';
import { View } from 'react-native';
import { StarIcon, StarOutlineIcon } from '../../../assets/icons';

const MAX_STARS = 5;

type Props = {
  /** Rounded to whole stars. */
  rating: number;
  size: number;
  gap: number;
};

export function StarRating({ rating, size, gap }: Props) {
  const filled = Math.round(rating);

  return (
    <View
      accessible
      accessibilityLabel={`${rating} out of ${MAX_STARS} stars`}
      style={{ gap }}
      className="flex-row items-center"
    >
      {Array.from({ length: MAX_STARS }, (_, index) =>
        index < filled ? (
          <StarIcon key={index} width={size} height={size} />
        ) : (
          <StarOutlineIcon key={index} width={size} height={size} />
        ),
      )}
    </View>
  );
}

export default StarRating;
