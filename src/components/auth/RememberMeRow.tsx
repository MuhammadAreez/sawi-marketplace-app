import React from 'react';
import { Pressable, View } from 'react-native';
import { Checkbox, Text } from '../common';

type Props = {
  rememberMe: boolean;
  onRememberMeChange: (value: boolean) => void;
  onForgotPasswordPress: () => void;
};

export function RememberMeRow({
  rememberMe,
  onRememberMeChange,
  onForgotPasswordPress,
}: Props) {
  return (
    <View className="h-9 justify-end">
      <View className="flex-row items-end justify-between pt-1.5">
        <View className="flex-1 flex-row items-center gap-1">
          <Checkbox
            checked={rememberMe}
            onChange={onRememberMeChange}
            accessibilityLabel="Remember me"
          />
          <Text variant="inputData">Remember me</Text>
        </View>
        <Pressable
          accessibilityRole="link"
          hitSlop={{ top: 14, bottom: 14, left: 8, right: 8 }}
          onPress={onForgotPasswordPress}
        >
          <Text variant="overline" tone="brandSecondary" className="underline">
            Forgot Password
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

export default RememberMeRow;
