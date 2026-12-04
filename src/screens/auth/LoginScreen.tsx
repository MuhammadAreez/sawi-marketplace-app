import React, { useRef } from 'react';
import { TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LockIcon, MailIcon } from '../../../assets/icons';
import {
  AuthActions,
  AuthScreenLayout,
  RememberMeRow,
} from '../../components/auth';
import { TextField } from '../../components/common';
import { useSocialSignIn } from '../../hooks/auth/useSocialSignIn';
import { useLoginForm } from '../../hooks/auth/useLoginForm';
import { AuthStackParamList } from '../../routes/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { bind, rememberMe, setRememberMe, submit, isSubmitting, formError } =
    useLoginForm();
  const social = useSocialSignIn();
  const passwordRef = useRef<TextInput>(null);

  return (
    <AuthScreenLayout
      title="Welcome Back"
      subtitle="Log in to keep browsing, chatting, and selling."
    >
      <View className="gap-6">
        <TextField
          label="Email"
          placeholder="JohnDoe@gmail.com"
          icon={<MailIcon width={16.125} height={13.875} />}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
          {...bind('email')}
        />
        <View>
          <TextField
            ref={passwordRef}
            label="Password"
            placeholder="*********"
            icon={<LockIcon width={18} height={18} />}
            isPassword
            autoComplete="current-password"
            textContentType="password"
            returnKeyType="go"
            onSubmitEditing={submit}
            {...bind('password')}
          />
          <RememberMeRow
            rememberMe={rememberMe}
            onRememberMeChange={setRememberMe}
            onForgotPasswordPress={() => navigation.navigate('ForgotPassword')}
          />
        </View>
      </View>
      <AuthActions
        className="mt-[27.32px]"
        primaryLabel="Login"
        onPrimaryPress={submit}
        isSubmitting={isSubmitting}
        error={formError ?? social.error}
        onSocialPress={social.signIn}
        pendingProvider={social.pendingProvider}
        footerPrompt="Don't have an account?"
        footerLinkLabel="Sign up"
        onFooterLinkPress={() => navigation.navigate('SignUp')}
      />
    </AuthScreenLayout>
  );
}

export default LoginScreen;
