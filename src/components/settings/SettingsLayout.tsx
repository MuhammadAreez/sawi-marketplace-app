import { BottomTabBarHeightContext } from '@react-navigation/bottom-tabs';
import React, { useContext } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthBackground } from '../auth';
import { ScreenHeader } from '../common';
import { useTabBarHeight } from '../navigation';

const HEADER_TOP_GAP = 4;
const CONTENT_TOP_GAP = 20;
const ABOVE_TAB_BAR = 16;
const BOTTOM_GAP = 20;

type Props = {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
  /** Pinned to the bottom until the content is tall enough to push it down. */
  footer?: React.ReactNode;
};

/**
 * A settings-style page: centred title, content, and a footer that clears the
 * tab bar when there is one (inside the Profile tab) or the home indicator.
 */
export function SettingsLayout({ title, onBack, children, footer }: Props) {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useTabBarHeight();
  const isInTabs = useContext(BottomTabBarHeightContext) !== undefined;
  const paddingBottom = isInTabs
    ? tabBarHeight + ABOVE_TAB_BAR
    : Math.max(insets.bottom, BOTTOM_GAP);

  return (
    <AuthBackground>
      <View style={{ paddingTop: insets.top + HEADER_TOP_GAP }}>
        <ScreenHeader title={title} align="center" onBack={onBack} />
      </View>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.content, { paddingBottom }]}
        >
          {children}
          {footer ? <View className="mt-auto pt-6">{footer}</View> : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </AuthBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: CONTENT_TOP_GAP,
  },
});

export default SettingsLayout;
