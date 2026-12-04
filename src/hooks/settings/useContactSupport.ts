import { Linking } from 'react-native';
import { SUPPORT_EMAIL } from '../../config/env';
import { showToast } from '../../store/toastStore';

/** Opens the mail app; without one, shows the address so it can be copied by hand. */
export function useContactSupport() {
  return () =>
    Linking.openURL(
      `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('SAWI support')}`,
    ).catch(() => showToast(`Email us at ${SUPPORT_EMAIL}`));
}
