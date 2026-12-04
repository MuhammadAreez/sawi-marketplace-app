import { useMutation } from '@tanstack/react-query';
import { authService } from '../../services/authService';
import { toApiError } from '../../utils/apiError';
import { validateEmail } from '../../utils/validation';
import { FormValidators, useForm } from '../common/useForm';

type ForgotPasswordValues = { email: string };

const validators: FormValidators<ForgotPasswordValues> = {
  email: validateEmail,
};

export function useForgotPasswordForm(onCodeSent: (email: string) => void) {
  const form = useForm<ForgotPasswordValues>({ email: '' }, validators);

  const mutation = useMutation({
    mutationFn: authService.requestPasswordReset,
    onSuccess: (_, email) => onCodeSent(email),
  });

  const submit = () => {
    if (!form.validate()) return;
    mutation.mutate(form.values.email.trim());
  };

  return {
    bind: form.bind,
    submit,
    isSubmitting: mutation.isPending,
    formError: mutation.error ? toApiError(mutation.error).message : undefined,
  };
}
