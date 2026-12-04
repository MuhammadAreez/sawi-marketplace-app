import React, { useRef } from 'react';
import { TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CallIcon, LockIcon, MailIcon, UserIcon } from '../../../assets/icons';
import {
  AuthActions,
  AuthScreenLayout,
  TermsAgreement,
} from '../../components/auth';
import { TextField } from '../../components/common';
import { useSocialSignIn } from '../../hooks/auth/useSocialSignIn';
import { useSignUpForm } from '../../hooks/auth/useSignUpForm';
import { AuthStackParamList } from '../../routes/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

export function SignUpScreen({ navigation }: Props) {
  const {
    bind,
    agreedToTerms,
    toggleTerms,
    termsError,
    submit,
    isSubmitting,
    formError,
    confirmTermsAccepted,
  } = useSignUpForm(email =>
    navigation.navigate('OtpVerification', { email, purpose: 'signup' }),
  );
  const social = useSocialSignIn();
  const emailRef = useRef<TextInput>(null);
  const phoneRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

  return (
    <AuthScreenLayout
      title="Create Your Account"
      subtitle="Join Dubai's fastest-growing marketplace."
    >
      <View className="gap-6">
        <TextField
          label="Full Name"
          placeholder="John Doe"
          icon={<UserIcon width={18} height={18} />}
          autoCapitalize="words"
          autoComplete="name"
          textContentType="name"
          returnKeyType="next"
          onSubmitEditing={() => emailRef.current?.focus()}
          {...bind('fullName')}
        />
        <TextField
          ref={emailRef}
          label="Email"
          placeholder="JohnDoe@gmail.com"
          icon={<MailIcon width={16.125} height={13.875} />}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="next"
          onSubmitEditing={() => phoneRef.current?.focus()}
          {...bind('email')}
        />
        <TextField
          ref={phoneRef}
          label="Phone"
          placeholder="+1234567890"
          icon={<CallIcon width={18} height={18} />}
          keyboardType="phone-pad"
          autoComplete="tel"
          textContentType="telephoneNumber"
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
          {...bind('phone')}
        />
        <View>
          <TextField
            ref={passwordRef}
            label="Password"
            placeholder="*********"
            icon={<LockIcon width={18} height={18} />}
            isPassword
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="done"
            {...bind('password')}
          />
          <TermsAgreement
            agreed={agreedToTerms}
            onChange={toggleTerms}
            onOpenDocument={document =>
              navigation.navigate('Legal', { document })
            }
            error={termsError}
          />
        </View>
      </View>
      <AuthActions
        className="mt-[32.04px]"
        primaryLabel="Sign Up"
        onPrimaryPress={submit}
        isSubmitting={isSubmitting}
        error={formError ?? social.error}
        onSocialPress={provider => {
          if (confirmTermsAccepted()) social.signIn(provider);
        }}
        pendingProvider={social.pendingProvider}
        footerPrompt="Already have an account?"
        footerLinkLabel="Login"
        onFooterLinkPress={() => navigation.popTo('Login')}
      />
    </AuthScreenLayout>
  );
}

export default SignUpScreen;
