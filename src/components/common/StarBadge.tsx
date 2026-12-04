import React from 'react';
import { StyleSheet, View } from 'react-native';
import { StarLargeIcon } from '../../../assets/icons';
import { IllustrationBadge } from './IllustrationBadge';

/** Tilted star over the brand dot, for review states. */
export function StarBadge() {
  return (
    <IllustrationBadge
      dotOffset={{ left: 9.41, top: 20.38 }}
      dotSize={46.29}
      icon={
        <View style={styles.tilted}>
          <StarLargeIcon width={60} height={60} />
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  tilted: { transform: [{ rotate: '-19.03deg' }] },
});

export default StarBadge;
