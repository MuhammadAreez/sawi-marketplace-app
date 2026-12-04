import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { authService } from '../../services/authService';
import { useAuthStore } from '../../store/authStore';
import { toApiError } from '../../utils/apiError';
import { required, validateEmail } from '../../utils/validation';
import { FormValidators, useForm } from '../common/useForm';

type LoginValues = { email: string; password: string };

const validators: FormValidators<LoginValues> = {
  email: validateEmail,
  password: required('Password is required'),
};

export function useLoginForm() {
  const form = useForm<LoginValues>({ email: '', password: '' }, validators);
  const [rememberMe, setRememberMe] = useState(true);
  const setSession = useAuthStore(s => s.setSession);

  const mutation = useMutation({
    mutationFn: authService.login,
    onSuccess: session => setSession(session, rememberMe),
  });

  const submit = () => {
    if (!form.validate()) return;
    mutation.mutate({
      email: form.values.email.trim(),
      password: form.values.password,
    });
  };

  return {
    bind: form.bind,
    rememberMe,
    setRememberMe,
    submit,
    isSubmitting: mutation.isPending,
    formError: mutation.error ? toApiError(mutation.error).message : undefined,
  };
}
