import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { ThemedModal } from './ThemedModal';

export type PopoverItem = { label: string; onPress: () => void };

type Props = {
  visible: boolean;
  items: PopoverItem[];
  /** Distance of the menu's top-right corner from the screen's. */
  anchor: { top: number; right: number };
  onClose: () => void;
};

/** Small dropdown under a button; tapping outside closes it. */
export function PopoverMenu({ visible, items, anchor, onClose }: Props) {
  return (
    <ThemedModal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Pressable
        accessibilityLabel="Close menu"
        onPress={onClose}
        style={StyleSheet.absoluteFill}
      />
      <View
        accessibilityRole="menu"
        style={[styles.menu, anchor]}
        className="w-[157px] overflow-hidden rounded-lg border border-borderTertiary2 bg-bgSecondary"
      >
        {items.map(item => (
          <Pressable
            key={item.label}
            accessibilityRole="menuitem"
            onPress={() => {
              onClose();
              item.onPress();
            }}
            className="h-11 justify-center px-[18px] active:opacity-60"
          >
            <Text variant="body2">{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </ThemedModal>
  );
}

const styles = StyleSheet.create({
  menu: {
    position: 'absolute',
    shadowColor: '#000',
    shadowOffset: { width: -8, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 8,
  },
});

export default PopoverMenu;
