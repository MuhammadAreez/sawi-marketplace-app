import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LogoCompact } from '../../../assets/icons';
import { Text } from '../common';
import { AuthBackground } from './AuthBackground';

const LOGO_TOP_GAP = 19;
const LOGO_WIDTH = 143;
const LOGO_HEIGHT = 52.53;
const HEADER_TOP_GAP = 25.47;
const MIN_BOTTOM_PADDING = 28;

type Props = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

export function AuthScreenLayout({ title, subtitle, children }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <AuthBackground>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            {
              paddingTop: insets.top + LOGO_TOP_GAP,
              paddingBottom: Math.max(insets.bottom, MIN_BOTTOM_PADDING),
            },
          ]}
        >
          <LogoCompact width={LOGO_WIDTH} height={LOGO_HEIGHT} />
          <View style={styles.header} className="gap-0.5">
            <Text variant="h1">{title}</Text>
            <Text variant="body1">{subtitle}</Text>
          </View>
          <View className="mt-7">{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </AuthBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingHorizontal: 16, flexGrow: 1 },
  header: { marginTop: HEADER_TOP_GAP },
});

export default AuthScreenLayout;
