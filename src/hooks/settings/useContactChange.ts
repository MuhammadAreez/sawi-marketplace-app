import { useMutation } from '@tanstack/react-query';
import { authService } from '../../services/authService';
import { useAuthStore } from '../../store/authStore';
import { showToast } from '../../store/toastStore';
import { ContactChange, User } from '../../types/auth';
import { toApiError } from '../../utils/apiError';
import { validateEmail, validatePhone } from '../../utils/validation';
import { useCodeVerification } from '../common/useCodeVerification';
import { FormValidators, useForm } from '../common/useForm';

const validators: FormValidators<ContactChange> = {
  email: validateEmail,
  phone: validatePhone,
};

/** Asks for a code to be sent before an email or phone change takes effect. */
export function useContactForm(
  user: User,
  onCodeSent: (change: ContactChange) => void,
) {
  const form = useForm<ContactChange>(
    { email: user.email, phone: user.phone },
    validators,
  );
  const change = {
    email: form.values.email.trim(),
    phone: form.values.phone.trim(),
  };
  const isUnchanged =
    change.email === user.email && change.phone === user.phone;

  const mutation = useMutation({
    mutationFn: () => authService.requestContactChange(change),
    onSuccess: () => onCodeSent(change),
    onError: error => showToast(toApiError(error).message, 'error'),
  });

  return {
    bind: form.bind,
    isUnchanged,
    submit: () => {
      if (form.validate()) mutation.mutate();
    },
    isSending: mutation.isPending,
  };
}

export function useContactVerification(email: string, onVerified: () => void) {
  const updateUser = useAuthStore(s => s.updateUser);
  return useCodeVerification({
    verify: async code => {
      updateUser(await authService.verifyContactChange(code));
      showToast('Contact details updated');
      onVerified();
    },
    resend: () => authService.resendCode(email, 'contactChange'),
  });
}
