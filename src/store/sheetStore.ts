import { create } from 'zustand';

type SheetState = {
  openCount: number;
  register: () => () => void;
};

/** Counts mounted bottom sheets so the tab bar can step aside for them. */
export const useSheetStore = create<SheetState>()(set => ({
  openCount: 0,
  register: () => {
    set(state => ({ openCount: state.openCount + 1 }));
    return () => set(state => ({ openCount: state.openCount - 1 }));
  },
}));
