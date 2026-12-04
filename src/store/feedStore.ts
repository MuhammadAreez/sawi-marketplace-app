import { create } from 'zustand';

type FeedState = {
  /** `null` is the "For You" feed. */
  categoryId: string | null;
  setCategory: (categoryId: string | null) => void;
};

export const useFeedStore = create<FeedState>()(set => ({
  categoryId: null,
  setCategory: categoryId => set({ categoryId }),
}));
