import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WaveDark, WaveLight } from '../../../assets/icons';
import { OnboardingSlide as Slide } from '../../content/onboardingSlides';
import { CONSTANTS } from '../../theme/colors';
import { useTheme } from '../../theme';
import { Button, Text } from '../common';
import { PageIndicator } from './PageIndicator';

const DESIGN_HEIGHT = 844;
const WAVE_HEIGHT = 283;
const CONTENT_BOTTOM = { dark: 39, light: 43 } as const;

type Props = {
  slide: Slide;
  index: number;
  count: number;
  width: number;
  height: number;
  actionLabel: string;
  onAction?: () => void;
};

export function OnboardingSlide({
  slide,
  index,
  count,
  width,
  height,
  actionLabel,
  onAction,
}: Props) {
  const { scheme } = useTheme();
  const insets = useSafeAreaInsets();
  const isDark = scheme === 'dark';
  const bottom = Math.max(CONTENT_BOTTOM[scheme], insets.bottom + 8);

  return (
    <View
      style={{ width, height }}
      className={`overflow-hidden ${isDark ? 'bg-black' : 'bg-white'}`}
    >
      <Image
        source={slide.image}
        resizeMode="cover"
        style={[styles.image, slide.imageFrame]}
      />
      <View
        style={[
          StyleSheet.absoluteFill,
          { experimental_backgroundImage: slide.fade[scheme] },
        ]}
      />
      <View
        style={[
          styles.tint,
          {
            height: (slide.tintHeight[scheme] / DESIGN_HEIGHT) * height,
          },
          isDark ? styles.tintDark : styles.tintLight,
        ]}
      />

      {isDark ? (
        <View style={styles.wave}>
          <WaveDark
            width={width}
            height={WAVE_HEIGHT}
            preserveAspectRatio="none"
          />
        </View>
      ) : (
        <View style={[styles.wave, styles.waveLight]}>
          <WaveLight
            width={1174.59}
            height={409.414}
            style={styles.waveLightArt}
          />
        </View>
      )}

      <View style={[styles.content, { bottom }]} className="gap-[38px]">
        <View className="w-[316px] gap-[29px]">
          <View className="gap-2">
            <Text variant="h1" style={{ width: slide.titleWidth }}>
              {slide.title}
            </Text>
            <Text variant="body1" className="w-[284px]">
              {slide.body}
            </Text>
          </View>
          <PageIndicator count={count} activeIndex={index} />
        </View>
        <Button
          label={actionLabel}
          size={isDark ? 'lg' : 'md'}
          onPress={onAction}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  image: { position: 'absolute' },
  tint: { position: 'absolute', top: 0, left: 0, right: 0 },
  tintDark: { backgroundColor: CONSTANTS.MAROON, mixBlendMode: 'overlay' },
  tintLight: {
    backgroundColor: CONSTANTS.GOLD_TINT,
    mixBlendMode: 'soft-light',
  },
  wave: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: WAVE_HEIGHT,
  },
  waveLight: { opacity: 0.21, overflow: 'hidden' },
  waveLightArt: { position: 'absolute', left: -259, top: 26 },
  content: { position: 'absolute', left: 27, right: 27 },
});

export default OnboardingSlide;
