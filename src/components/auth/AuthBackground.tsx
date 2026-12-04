import React from 'react';
import { StyleSheet, View } from 'react-native';
import { WaveAuth } from '../../../assets/icons';

const WAVE_WIDTH = 1174.59;
const WAVE_HEIGHT = 409.414;

export function AuthBackground({ children }: { children: React.ReactNode }) {
  return (
    <View className="flex-1 overflow-hidden bg-bgSecondary">
      <WaveAuth width={WAVE_WIDTH} height={WAVE_HEIGHT} style={styles.wave} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  wave: { position: 'absolute', left: -252, bottom: -172.41 },
});

export default AuthBackground;
