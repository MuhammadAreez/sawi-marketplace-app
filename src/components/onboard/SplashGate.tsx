import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { FadeOut } from 'react-native-reanimated';
import { SplashScreen } from '../../screens/onboard/SplashScreen';

const SPLASH_DURATION_MS = 1500;

/** Holds the splash over the app while the first screen mounts underneath. */
export function SplashGate({ children }: { children: React.ReactNode }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {children}
      {isVisible ? (
        <Animated.View
          exiting={FadeOut.duration(300)}
          style={StyleSheet.absoluteFill}
        >
          <SplashScreen />
        </Animated.View>
      ) : null}
    </>
  );
}

export default SplashGate;
