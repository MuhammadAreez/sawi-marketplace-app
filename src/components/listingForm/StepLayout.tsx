import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Text } from '../common';

const TOP_GAP = 31;
const BOTTOM_GAP = 20;

type Action = { label: string; onPress: () => void; isLoading?: boolean };

type Props = {
  title?: string;
  subtitle?: string;
  primaryAction?: Action;
  onBack?: () => void;
  children: React.ReactNode;
};

/**
 * One step of the listing flow: heading, content, and Next / Back pinned to
 * the bottom until the content is tall enough to push them down. The
 * gesture-handler ScrollView lets photo dragging win over scrolling.
 */
export function StepLayout({
  title,
  subtitle,
  primaryAction,
  onBack,
  children,
}: Props) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
      automaticallyAdjustKeyboardInsets
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Math.max(insets.bottom, BOTTOM_GAP) },
      ]}
    >
      {title ? (
        <View className="gap-1 px-5 pb-1.5">
          <Text variant="h3">{title}</Text>
          {subtitle ? <Text variant="body2">{subtitle}</Text> : null}
        </View>
      ) : null}
      {children}
      {primaryAction || onBack ? (
        <View className="mt-auto gap-2.5 px-5 pt-6">
          {primaryAction ? (
            <Button
              label={primaryAction.label}
              isLoading={primaryAction.isLoading}
              onPress={primaryAction.onPress}
            />
          ) : null}
          {onBack ? (
            <Button
              variant="outline"
              label="Back"
              disabled={primaryAction?.isLoading}
              onPress={onBack}
            />
          ) : null}
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingTop: TOP_GAP },
});

export default StepLayout;
