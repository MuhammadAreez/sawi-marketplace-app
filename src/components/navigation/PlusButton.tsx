import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { PlusIcon } from '../../../assets/icons';

const RING_SIZE = 65.6;
const BUTTON_SIZE = 52.38;

export function PlusButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Post a listing"
      onPress={onPress}
      style={styles.container}
      className="active:opacity-80"
    >
      <View
        style={styles.ring}
        className="rounded-full border-[0.8px] border-borderTertiary2"
      />
      <View
        style={styles.button}
        className="items-center justify-center rounded-full bg-brand"
      >
        <PlusIcon width={22.77} height={22.77} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { width: 66, height: 71.5 },
  ring: {
    position: 'absolute',
    width: RING_SIZE,
    height: RING_SIZE,
    left: 33.2 - RING_SIZE / 2,
    top: 33 - RING_SIZE / 2,
  },
  button: {
    position: 'absolute',
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    left: 33.4 - BUTTON_SIZE / 2,
    top: 32.45 - BUTTON_SIZE / 2,
  },
});

export default PlusButton;
