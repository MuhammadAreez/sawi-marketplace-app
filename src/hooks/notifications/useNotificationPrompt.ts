import { useState } from 'react';
import { notificationService } from '../../services/notificationService';
import { useNotificationStore } from '../../store/notificationStore';
import { showToast } from '../../store/toastStore';

const TURN_ON_LATER =
  'You can turn notifications on anytime in your phone settings.';

/** Asks for permission once; either answer records it and calls `onDone`. */
export function useNotificationPrompt(onDone: () => void) {
  const markPromptAnswered = useNotificationStore(s => s.markPromptAnswered);
  const [isRequesting, setIsRequesting] = useState(false);

  const allow = async () => {
    setIsRequesting(true);
    try {
      const permission = await notificationService.requestPermission();
      if (permission !== 'granted') showToast(TURN_ON_LATER);
    } catch {
      showToast(TURN_ON_LATER);
    } finally {
      setIsRequesting(false);
      markPromptAnswered();
      onDone();
    }
  };

  const notNow = () => {
    markPromptAnswered();
    onDone();
  };

  return { allow, notNow, isRequesting };
}
