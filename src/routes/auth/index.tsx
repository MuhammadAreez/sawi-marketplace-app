import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ForgotPasswordScreen } from '../../screens/auth/ForgotPasswordScreen';
import { LoginScreen } from '../../screens/auth/LoginScreen';
import { OtpVerificationScreen } from '../../screens/auth/OtpVerificationScreen';
import { PasswordResetSuccessScreen } from '../../screens/auth/PasswordResetSuccessScreen';
import { ResetPasswordScreen } from '../../screens/auth/ResetPasswordScreen';
import { SignUpScreen } from '../../screens/auth/SignUpScreen';
import { LegalScreen } from '../../screens/settings/LegalScreen';
import { AuthStackParamList } from '../types';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthFlow() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
      <Stack.Screen
        name="PasswordResetSuccess"
        component={PasswordResetSuccessScreen}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen name="Legal" component={LegalScreen} />
    </Stack.Navigator>
  );
}

export default AuthFlow;
