import { create } from 'zustand';

export type ToastTone = 'success' | 'error';

type ToastMessage = { id: number; message: string; tone: ToastTone };

type ToastState = {
  toast: ToastMessage | null;
  show: (message: string, tone?: ToastTone) => void;
  hide: () => void;
};

let nextId = 1;

/** One toast at a time; a new message replaces the one on screen. */
export const useToastStore = create<ToastState>()(set => ({
  toast: null,
  show: (message, tone = 'success') =>
    set({ toast: { id: nextId++, message, tone } }),
  hide: () => set({ toast: null }),
}));

export const showToast = (message: string, tone?: ToastTone) =>
  useToastStore.getState().show(message, tone);
