import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { MAX_RECENT_SEARCHES } from '../content/search';
import { mmkvStorage } from '../storage';

type RecentSearchState = {
  queries: string[];
  add: (query: string) => void;
  remove: (query: string) => void;
  clear: () => void;
};

const isSame = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** Most recent first, case-insensitively unique. */
export const useRecentSearchStore = create<RecentSearchState>()(
  persist(
    set => ({
      queries: [],
      add: query =>
        set(state => ({
          queries: [
            query,
            ...state.queries.filter(existing => !isSame(existing, query)),
          ].slice(0, MAX_RECENT_SEARCHES),
        })),
      remove: query =>
        set(state => ({
          queries: state.queries.filter(existing => !isSame(existing, query)),
        })),
      clear: () => set({ queries: [] }),
    }),
    { name: 'recent-searches', storage: createJSONStorage(() => mmkvStorage) },
  ),
);
