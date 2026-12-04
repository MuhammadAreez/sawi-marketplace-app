import './global.css';
import React from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary, ThemeRoot, ToastHost } from './src/components/common';
import { SplashGate } from './src/components/onboard';
import Routes from './src/routes';
import queryClient from './src/utils/queryClient';

function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <QueryClientProvider client={queryClient}>
        <ThemeRoot>
          <ErrorBoundary>
            <SafeAreaProvider>
              <SplashGate>
                <Routes />
                <ToastHost />
              </SplashGate>
            </SafeAreaProvider>
          </ErrorBoundary>
        </ThemeRoot>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});

export default App;
