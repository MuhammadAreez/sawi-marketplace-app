import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { authService } from '../../services/authService';
import { toApiError } from '../../utils/apiError';
import {
  required,
  validateEmail,
  validateNewPassword,
  validatePhone,
} from '../../utils/validation';
import { FormValidators, useForm } from '../common/useForm';

type SignUpValues = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
};

const validators: FormValidators<SignUpValues> = {
  fullName: required('Full name is required'),
  email: validateEmail,
  phone: validatePhone,
  password: validateNewPassword,
};

const TERMS_ERROR = 'Please accept the Terms of Service and Privacy Policy';

export function useSignUpForm(onCodeSent: (email: string) => void) {
  const form = useForm<SignUpValues>(
    { fullName: '', email: '', phone: '', password: '' },
    validators,
  );
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [termsError, setTermsError] = useState<string>();

  const mutation = useMutation({
    mutationFn: authService.signUp,
    onSuccess: (_, payload) => onCodeSent(payload.email),
  });

  const toggleTerms = (value: boolean) => {
    setAgreedToTerms(value);
    if (value) setTermsError(undefined);
  };

  /** Flags the checkbox when unticked; every way of signing up needs it. */
  const confirmTermsAccepted = () => {
    setTermsError(agreedToTerms ? undefined : TERMS_ERROR);
    return agreedToTerms;
  };

  const submit = () => {
    const isValid = form.validate();
    if (!confirmTermsAccepted() || !isValid) return;
    mutation.mutate({
      fullName: form.values.fullName.trim(),
      email: form.values.email.trim(),
      phone: form.values.phone.replace(/[\s-]/g, ''),
      password: form.values.password,
    });
  };

  return {
    bind: form.bind,
    agreedToTerms,
    toggleTerms,
    termsError,
    confirmTermsAccepted,
    submit,
    isSubmitting: mutation.isPending,
    formError: mutation.error ? toApiError(mutation.error).message : undefined,
  };
}
