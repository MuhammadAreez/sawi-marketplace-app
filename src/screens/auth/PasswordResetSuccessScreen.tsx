import React from 'react';
import { View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthBackground } from '../../components/auth';
import { Button, SuccessBadge, Text } from '../../components/common';
import { AuthStackParamList } from '../../routes/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'PasswordResetSuccess'>;

export function PasswordResetSuccessScreen({ navigation }: Props) {
  return (
    <AuthBackground>
      <View className="flex-1 items-center justify-center gap-5 px-[23px]">
        <SuccessBadge />
        <View className="w-full items-center gap-1">
          <Text variant="h2">Password Reset!</Text>
          <Text variant="body2" className="w-[316px] text-center">
            Your password reset is successful. Please login using new password.
          </Text>
        </View>
        <Button label="Continue" onPress={() => navigation.popTo('Login')} />
      </View>
    </AuthBackground>
  );
}

export default PasswordResetSuccessScreen;
