import GorhomBottomSheet, {
  BottomSheetBackdropProps,
  BottomSheetHandleProps,
} from '@gorhom/bottom-sheet';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  Keyboard,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  SlideOutDown,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useKeyboardVisible } from '../../hooks/common/useKeyboardVisible';
import { useSheetStore } from '../../store/sheetStore';
import { useTheme } from '../../theme';

const MIN_BOTTOM_PADDING = 20;
const MAX_HEIGHT = 738;
// Keeps the Home top bar (category chips, search, location) visible above a
// fully expanded sheet.
const TOP_CLEARANCE = 86;

type SheetLayout = 'padded' | 'flush';

/** Handle area above the content; flush sheets draw their own edge-to-edge chrome. */
const HANDLE: Record<SheetLayout, { height: number; paddingBottom: number }> = {
  padded: { height: 34, paddingBottom: 4 },
  flush: { height: 20, paddingBottom: 6 },
};
const RADIUS: Record<SheetLayout, number> = { padded: 22, flush: 24 };
const DIM_OPACITY = 0.6;

type Props = {
  children: React.ReactNode;
  /** When set, the sheet closes on drag down or a tap outside it. */
  onDismiss?: () => void;
  /**
   * Takes over drag down and outside taps to step back inside the sheet; the
   * sheet stays open.
   */
  onBack?: () => void;
  /** `'max'` fills the available height; a number fixes it; omitted fits the content. */
  height?: number | 'max';
  /** `flush` drops the content padding for sheets with full-width rows and footers. */
  layout?: SheetLayout;
  /** Darkens the screen behind the sheet, for sheets over busy content. */
  isDimmed?: boolean;
};

function Dim({
  animatedIndex,
}: Pick<BottomSheetBackdropProps, 'animatedIndex'>) {
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(
      animatedIndex.value,
      [-1, 0],
      [0, DIM_OPACITY],
      Extrapolation.CLAMP,
    ),
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, style]}
      className="bg-black"
    />
  );
}

function SheetHandle({
  layout,
}: BottomSheetHandleProps & { layout: SheetLayout }) {
  return (
    <View
      accessibilityRole="adjustable"
      accessibilityLabel="Sheet handle"
      style={HANDLE[layout]}
      className="w-full items-center justify-end"
    >
      <View className="h-1 w-10 rounded-sm bg-sheetHandle" />
    </View>
  );
}

export function BottomSheet({
  children,
  onDismiss,
  onBack,
  height,
  layout = 'padded',
  isDimmed = false,
}: Props) {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const { colors } = useTheme();
  const sheetRef = useRef<GorhomBottomSheet>(null);
  const registerSheet = useSheetStore(s => s.register);
  const releaseSheet = useRef<(() => void) | null>(null);

  // The tab bar follows the sheet's motion rather than its mount, so it comes
  // back as soon as the sheet starts closing instead of after it unmounts.
  const holdTabBar = useCallback(() => {
    releaseSheet.current ??= registerSheet();
  }, [registerSheet]);
  const releaseTabBar = useCallback(() => {
    releaseSheet.current?.();
    releaseSheet.current = null;
  }, []);

  useEffect(() => {
    holdTabBar();
    return () => {
      releaseTabBar();
      Keyboard.dismiss();
    };
  }, [holdTabBar, releaseTabBar]);

  const isKeyboardVisible = useKeyboardVisible();

  const handleAnimate = useCallback(
    (_fromIndex: number, toIndex: number) => {
      if (toIndex !== -1) {
        holdTabBar();
        return;
      }
      Keyboard.dismiss();
      if (!onBack) releaseTabBar();
    },
    [holdTabBar, onBack, releaseTabBar],
  );

  const maxHeight = Math.min(
    MAX_HEIGHT,
    windowHeight - insets.top - TOP_CLEARANCE,
  );
  const handleHeight = HANDLE[layout].height;
  const fixedHeight =
    height === 'max' ? maxHeight : height && Math.min(height, maxHeight);

  // Sized from our own measurement: gorhom's enableDynamicSizing keeps the
  // first content height under Reanimated 4.7, so the sheet never grew or
  // shrank between steps.
  const snapPoints = useSharedValue<(string | number)[]>([maxHeight]);
  const handleContentLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const contentHeight = event.nativeEvent.layout.height + handleHeight;
      snapPoints.set([Math.min(contentHeight, maxHeight)]);
    },
    [handleHeight, maxHeight, snapPoints],
  );

  useEffect(() => {
    if (fixedHeight) snapPoints.set([fixedHeight]);
  }, [fixedHeight, snapPoints]);

  // gorhom has no way to veto a drag-to-close, so stepping back lets it close
  // and then reopens once the parent has rendered the previous step.
  const [reopenCount, setReopenCount] = useState(0);
  useEffect(() => {
    if (reopenCount > 0) sheetRef.current?.snapToIndex(0);
  }, [reopenCount]);

  const handleClose = useCallback(() => {
    if (onBack) {
      onBack();
      setReopenCount(count => count + 1);
    } else {
      onDismiss?.();
    }
  }, [onBack, onDismiss]);

  // With the keyboard up, the first tap outside only puts the keyboard away.
  const handleBackdropPress = useCallback(() => {
    if (Keyboard.isVisible()) Keyboard.dismiss();
    else if (onBack) onBack();
    else sheetRef.current?.close();
  }, [onBack]);

  const isDismissible = Boolean(onBack || onDismiss);

  // Android's back button acts like a tap outside rather than leaving the screen.
  useEffect(() => {
    if (!isDismissible) return;
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        handleBackdropPress();
        return true;
      },
    );
    return () => subscription.remove();
  }, [handleBackdropPress, isDismissible]);
  // gorhom's BottomSheetBackdrop never receives the tap with Gesture Handler 3.
  const renderBackdrop = useCallback(
    ({ style, animatedIndex }: BottomSheetBackdropProps) => (
      <>
        {isDimmed ? <Dim animatedIndex={animatedIndex} /> : null}
        {isDismissible ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close sheet"
            onPress={handleBackdropPress}
            style={[style, StyleSheet.absoluteFill]}
          />
        ) : null}
      </>
    ),
    [handleBackdropPress, isDimmed, isDismissible],
  );

  // The keyboard covers the home indicator, so its inset is not needed then.
  const safeBottom = isKeyboardVisible ? 0 : insets.bottom;
  const bottomPadding =
    layout === 'padded' ? Math.max(safeBottom, MIN_BOTTOM_PADDING) : safeBottom;

  const renderHandle = useCallback(
    (props: BottomSheetHandleProps) => (
      <SheetHandle {...props} layout={layout} />
    ),
    [layout],
  );

  return (
    <Animated.View
      pointerEvents="box-none"
      exiting={SlideOutDown.duration(220)}
      style={StyleSheet.absoluteFill}
    >
      <GorhomBottomSheet
        ref={sheetRef}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        topInset={insets.top}
        enablePanDownToClose={isDismissible}
        onAnimate={handleAnimate}
        onClose={handleClose}
        backdropComponent={renderBackdrop}
        handleComponent={renderHandle}
        keyboardBehavior="interactive"
        keyboardBlurBehavior="restore"
        enableBlurKeyboardOnGesture
        android_keyboardInputMode="adjustResize"
        backgroundStyle={[
          styles.background,
          {
            borderTopLeftRadius: RADIUS[layout],
            borderTopRightRadius: RADIUS[layout],
            backgroundColor: colors.BG_SECONDARY,
            borderColor: colors.BORDER_TERTIARY_2,
          },
        ]}
      >
        <Pressable
          accessible={false}
          onPress={Keyboard.dismiss}
          onLayout={handleContentLayout}
          style={[
            styles.content,
            layout === 'padded' && styles.padded,
            { paddingBottom: bottomPadding },
            fixedHeight
              ? { height: fixedHeight - handleHeight }
              : { maxHeight: maxHeight - handleHeight },
          ]}
        >
          {children}
        </Pressable>
      </GorhomBottomSheet>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  background: { borderTopWidth: 1 },
  // Without flexShrink: 0 the content shrinks into gorhom's fixed-height mask
  // and its layout never reports the new size.
  content: { flexShrink: 0 },
  padded: { gap: 14, paddingHorizontal: 20, paddingTop: 14 },
});

export default BottomSheet;
