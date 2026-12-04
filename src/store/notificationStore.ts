import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { mmkvStorage } from '../storage';

type NotificationState = {
  /** The pre-permission screen is shown once, the first time it is useful. */
  hasAnsweredPrompt: boolean;
  markPromptAnswered: () => void;
};

export const useNotificationStore = create<NotificationState>()(
  persist(
    set => ({
      hasAnsweredPrompt: false,
      markPromptAnswered: () => set({ hasAnsweredPrompt: true }),
    }),
    {
      name: 'notifications',
      storage: createJSONStorage(() => mmkvStorage),
    },
  ),
);
