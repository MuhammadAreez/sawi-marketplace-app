import React from 'react';
import { FlatList, useWindowDimensions, View } from 'react-native';
import { OnboardingSlide } from '../../components/onboard';
import {
  ONBOARDING_SLIDES,
  OnboardingSlide as Slide,
} from '../../content/onboardingSlides';
import { useOnboardingPager } from '../../hooks/onboard/useOnboardingPager';
import { useOnboardingStore } from '../../store/onboardingStore';

export function OnboardingScreen() {
  const completeOnboarding = useOnboardingStore(s => s.completeOnboarding);
  const { height } = useWindowDimensions();
  const { listRef, width, goToNext, handleMomentumEnd } = useOnboardingPager(
    ONBOARDING_SLIDES.length,
  );

  return (
    <View className="flex-1">
      <FlatList<Slide>
        ref={listRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={item => item.key}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumEnd}
        getItemLayout={(_, i) => ({
          length: width,
          offset: width * i,
          index: i,
        })}
        renderItem={({ item, index }) => (
          <OnboardingSlide
            slide={item}
            index={index}
            count={ONBOARDING_SLIDES.length}
            width={width}
            height={height}
            actionLabel={
              index === ONBOARDING_SLIDES.length - 1 ? 'Get Started' : 'Next'
            }
            onAction={
              index < ONBOARDING_SLIDES.length - 1
                ? goToNext
                : completeOnboarding
            }
          />
        )}
      />
    </View>
  );
}

export default OnboardingScreen;
