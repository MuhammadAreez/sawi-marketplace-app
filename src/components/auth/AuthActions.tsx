import React from 'react';
import { Pressable, View } from 'react-native';
import { SocialProvider } from '../../types/auth';
import { Button, FieldMessage, LabeledDivider, Text } from '../common';
import { SocialAuthButtons } from './SocialAuthButtons';

const OR_LINE_WIDTH = 105;

type Props = {
  primaryLabel: string;
  onPrimaryPress: () => void;
  isSubmitting: boolean;
  error?: string;
  onSocialPress: (provider: SocialProvider) => void;
  pendingProvider: SocialProvider | null;
  footerPrompt: string;
  footerLinkLabel: string;
  onFooterLinkPress: () => void;
  className?: string;
};

export function AuthActions({
  primaryLabel,
  onPrimaryPress,
  isSubmitting,
  error,
  onSocialPress,
  pendingProvider,
  footerPrompt,
  footerLinkLabel,
  onFooterLinkPress,
  className,
}: Props) {
  return (
    <View className={`w-full gap-3.5 ${className ?? ''}`}>
      {error ? <FieldMessage message={error} /> : null}
      <Button
        label={primaryLabel}
        onPress={onPrimaryPress}
        isLoading={isSubmitting}
        disabled={pendingProvider !== null}
      />
      <View className="w-full items-center gap-6">
        <LabeledDivider label="Or" lineWidth={OR_LINE_WIDTH} />
        <SocialAuthButtons
          onPress={onSocialPress}
          pendingProvider={pendingProvider}
          isDisabled={isSubmitting}
        />
      </View>
      <View className="flex-row justify-center">
        <Text variant="inputTag">{`${footerPrompt} `}</Text>
        <Pressable
          accessibilityRole="link"
          hitSlop={{ top: 14, bottom: 14, left: 8, right: 8 }}
          onPress={onFooterLinkPress}
        >
          <Text variant="inputTag" tone="accent" className="underline">
            {footerLinkLabel}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

export default AuthActions;
