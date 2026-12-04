import React from 'react';
import { View } from 'react-native';
import { AppleIcon, GoogleIcon } from '../../../assets/icons';
import { SocialProvider } from '../../types/auth';
import { Button } from '../common';

const ICON_SIZE = 20;
const APPLE_ASPECT = 21.94 / 27;

type Props = {
  onPress: (provider: SocialProvider) => void;
  /** The provider signing in right now; every button waits meanwhile. */
  pendingProvider: SocialProvider | null;
  isDisabled?: boolean;
};

export function SocialAuthButtons({
  onPress,
  pendingProvider,
  isDisabled = false,
}: Props) {
  const isBusy = isDisabled || pendingProvider !== null;
  return (
    <View className="w-full gap-3">
      <Button
        variant="outline"
        label="Continue With Google"
        icon={<GoogleIcon width={ICON_SIZE} height={ICON_SIZE} />}
        isLoading={pendingProvider === 'google'}
        disabled={isBusy}
        onPress={() => onPress('google')}
      />
      <Button
        variant="outline"
        label="Continue With Apple"
        icon={
          <View className="h-5 w-5 items-center justify-center">
            <AppleIcon width={ICON_SIZE * APPLE_ASPECT} height={ICON_SIZE} />
          </View>
        }
        isLoading={pendingProvider === 'apple'}
        disabled={isBusy}
        onPress={() => onPress('apple')}
      />
    </View>
  );
}

export default SocialAuthButtons;
