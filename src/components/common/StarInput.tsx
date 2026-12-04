import React from 'react';
import { Pressable, View } from 'react-native';
import { StarIcon, StarOutlineIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';

const STAR_SIZE = 44;
const STARS = [1, 2, 3, 4, 5];

type Props = { value: number; onChange: (value: number) => void };

/** Five tappable stars; each is a 44pt target. */
export function StarInput({ value, onChange }: Props) {
  const { colors } = useTheme();

  return (
    // The star art is inset in its box, so the row is pulled left to align
    // the first star with the text above.
    <View accessibilityRole="radiogroup" className="-ml-1.5 flex-row gap-2.5">
      {STARS.map(star => {
        const isFilled = star <= value;
        return (
          <Pressable
            key={star}
            accessibilityRole="radio"
            accessibilityLabel={`${star} ${star === 1 ? 'star' : 'stars'}`}
            accessibilityState={{ checked: star === value }}
            onPress={() => onChange(star)}
            className="active:opacity-70"
          >
            {isFilled ? (
              <StarIcon width={STAR_SIZE} height={STAR_SIZE} />
            ) : (
              <StarOutlineIcon
                width={STAR_SIZE}
                height={STAR_SIZE}
                color={colors.PLACEHOLDER}
              />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

export default StarInput;
