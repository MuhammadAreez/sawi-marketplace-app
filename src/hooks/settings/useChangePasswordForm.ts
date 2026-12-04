import { useMutation } from '@tanstack/react-query';
import { authService } from '../../services/authService';
import { showToast } from '../../store/toastStore';
import { toApiError } from '../../utils/apiError';
import {
  PASSWORD_MIN_LENGTH,
  required,
  validateNewPassword,
} from '../../utils/validation';
import { FormValidators, useForm } from '../common/useForm';

type PasswordValues = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const validators: FormValidators<PasswordValues> = {
  currentPassword: required('Enter your current password'),
  newPassword: validateNewPassword,
  confirmPassword: (value, values) =>
    value && value === values.newPassword ? undefined : "Passwords don't match",
};

/** The live checklist under the fields. */
export const passwordRules = ({
  newPassword,
  confirmPassword,
}: PasswordValues) => [
  {
    label: `At least ${PASSWORD_MIN_LENGTH} characters`,
    isMet: newPassword.length >= PASSWORD_MIN_LENGTH,
  },
  { label: 'One number', isMet: /[0-9]/.test(newPassword) },
  {
    label: 'Passwords match',
    isMet: confirmPassword.length > 0 && confirmPassword === newPassword,
  },
];

export function useChangePasswordForm(onChanged: () => void) {
  const form = useForm<PasswordValues>(
    { currentPassword: '', newPassword: '', confirmPassword: '' },
    validators,
  );
  const mutation = useMutation({
    mutationFn: () =>
      authService.changePassword({
        currentPassword: form.values.currentPassword,
        newPassword: form.values.newPassword,
      }),
    onSuccess: () => {
      showToast('Password changed');
      onChanged();
    },
    onError: error => showToast(toApiError(error).message, 'error'),
  });

  return {
    bind: form.bind,
    rules: passwordRules(form.values),
    submit: () => {
      if (form.validate()) mutation.mutate();
    },
    isSaving: mutation.isPending,
  };
}
