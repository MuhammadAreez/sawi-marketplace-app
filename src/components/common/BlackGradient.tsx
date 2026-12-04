import React, { useId } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

export type GradientStop = { offset: number; opacity: number };

type Props = {
  /** Offsets run from the bottom (0) to the top (1). */
  stops: GradientStop[];
};

/** Black fade over a photo, filling its parent, so text on top stays legible. */
export function BlackGradient({ stops }: Props) {
  // Each instance needs its own id; gradients share one document namespace.
  const id = useId();

  return (
    <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <LinearGradient id={id} x1="0" y1="1" x2="0" y2="0">
          {stops.map(stop => (
            <Stop
              key={stop.offset}
              offset={stop.offset}
              stopColor="#000"
              stopOpacity={stop.opacity}
            />
          ))}
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

export default BlackGradient;
