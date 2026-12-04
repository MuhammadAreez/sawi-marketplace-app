import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TOP_OFFSET = 69;
const DEFAULT_DURATION_MS = 2500;

type Props = {
  icon: React.ReactNode;
  children: React.ReactNode;
  onHide: () => void;
  durationMs?: number;
};

export function Toast({
  icon,
  children,
  onHide,
  durationMs = DEFAULT_DURATION_MS,
}: Props) {
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const timer = setTimeout(onHide, durationMs);
    return () => clearTimeout(timer);
  }, [durationMs, onHide]);

  return (
    <Animated.View
      accessibilityRole="alert"
      entering={FadeInUp.duration(220)}
      exiting={FadeOutUp.duration(220)}
      style={[styles.toast, { top: insets.top + TOP_OFFSET }]}
      className="flex-row items-center gap-2.5 rounded-lg border border-borderTertiary2 bg-bgSecondary px-4 py-[13px]"
    >
      {icon}
      <View className="flex-1">{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: { position: 'absolute', left: 16, right: 16 },
});

export default Toast;
