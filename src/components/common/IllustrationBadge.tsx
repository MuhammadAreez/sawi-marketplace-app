import React from 'react';
import { StyleSheet, View } from 'react-native';

const BADGE_SIZE = 78;
const DOT_SIZE = 60.178;

type Props = {
  icon: React.ReactNode;
  /** Offset of the filled dot behind the icon, as drawn in each design. */
  dotOffset: { left: number; top: number };
  dotSize?: number;
  size?: number;
};

/** A line icon over an offset brand-coloured dot (success, empty, error). */
export function IllustrationBadge({
  icon,
  dotOffset,
  dotSize = DOT_SIZE,
  size = BADGE_SIZE,
}: Props) {
  return (
    <View style={{ width: size, height: size }}>
      <View
        style={[styles.dot, dotOffset, { width: dotSize, height: dotSize }]}
        className="rounded-full bg-brand"
      />
      <View style={styles.icon}>{icon}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  dot: { position: 'absolute' },
  icon: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default IllustrationBadge;
