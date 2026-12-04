import React from 'react';
import { Modal, ModalProps, StyleSheet, View } from 'react-native';
import { themeVars, useScheme } from '../../theme';

/** A Modal renders in its own native root, outside ThemeRoot's CSS variables. */
export function ThemedModal({ children, ...props }: ModalProps) {
  const scheme = useScheme();
  return (
    <Modal {...props}>
      <View style={[styles.fill, themeVars[scheme]]}>{children}</View>
    </Modal>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });

export default ThemedModal;
