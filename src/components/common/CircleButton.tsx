import React from 'react';
import { Pressable } from 'react-native';

const SURFACE = {
  /** Over photos: matches the feed's chips. */
  overlay: 'bg-overlayChipBg',
  /** On the app background or inside sheets. */
  plain: 'bg-bgTertiary3',
} as const;

type Props = {
  accessibilityLabel: string;
  onPress: () => void;
  surface?: keyof typeof SURFACE;
  children: React.ReactNode;
};

/** 38pt round icon button (search, location, back, close). */
export function CircleButton({
  accessibilityLabel,
  onPress,
  surface = 'overlay',
  children,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={3}
      onPress={onPress}
      className={`h-[38px] w-[38px] items-center justify-center rounded-full border border-borderTertiary2 active:opacity-70 ${SURFACE[surface]}`}
    >
      {children}
    </Pressable>
  );
}

export default CircleButton;
