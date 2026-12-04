import React from 'react';
import { SuccessCheckIcon, WarningIcon } from '../../../assets/icons';
import { useToastStore } from '../../store/toastStore';
import { Text } from './Text';
import { Toast } from './Toast';

/** Renders whatever `showToast` last queued; mount once near the app root. */
export function ToastHost() {
  const toast = useToastStore(s => s.toast);
  const hide = useToastStore(s => s.hide);

  if (!toast) return null;

  return (
    <Toast
      key={toast.id}
      onHide={hide}
      icon={
        toast.tone === 'error' ? (
          <WarningIcon width={20} height={20} />
        ) : (
          <SuccessCheckIcon width={20} height={20} />
        )
      }
    >
      <Text variant="body1">{toast.message}</Text>
    </Toast>
  );
}

export default ToastHost;
