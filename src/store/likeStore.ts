import { create } from 'zustand';

type LikeState = {
  overrides: Record<string, boolean>;
  setLiked: (listingId: string, liked: boolean) => void;
  clear: (listingId: string) => void;
};

/** Optimistic like state layered over what the feed last returned. */
export const useLikeStore = create<LikeState>()(set => ({
  overrides: {},
  setLiked: (listingId, liked) =>
    set(state => ({ overrides: { ...state.overrides, [listingId]: liked } })),
  clear: listingId =>
    set(state => {
      const overrides = { ...state.overrides };
      delete overrides[listingId];
      return { overrides };
    }),
}));
