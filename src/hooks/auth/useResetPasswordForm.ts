import { useMutation } from '@tanstack/react-query';
import { authService } from '../../services/authService';
import { toApiError } from '../../utils/apiError';
import { validateNewPassword } from '../../utils/validation';
import { FormValidators, useForm } from '../common/useForm';

type ResetPasswordValues = { password: string; confirmPassword: string };

const validators: FormValidators<ResetPasswordValues> = {
  password: validateNewPassword,
  confirmPassword: (value, values) => {
    if (!value) return 'Re-enter your new password';
    if (value !== values.password) return 'Passwords do not match';
    return undefined;
  },
};

export function useResetPasswordForm(resetToken: string, onReset: () => void) {
  const form = useForm<ResetPasswordValues>(
    { password: '', confirmPassword: '' },
    validators,
  );

  const mutation = useMutation({
    mutationFn: authService.resetPassword,
    onSuccess: onReset,
  });

  const submit = () => {
    if (!form.validate()) return;
    mutation.mutate({ resetToken, password: form.values.password });
  };

  return {
    bind: form.bind,
    submit,
    isSubmitting: mutation.isPending,
    formError: mutation.error ? toApiError(mutation.error).message : undefined,
  };
}
