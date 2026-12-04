import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { mmkvStorage } from '../storage';

const MAX_RECENT_AREAS = 3;

type LocationState = {
  areaId: string | null;
  recentAreaIds: string[];
  hasSeenPermissionPrimer: boolean;
  setArea: (areaId: string) => void;
  markPermissionPrimerSeen: () => void;
};

export const useLocationStore = create<LocationState>()(
  persist(
    set => ({
      areaId: null,
      recentAreaIds: [],
      hasSeenPermissionPrimer: false,
      setArea: areaId =>
        set(state => ({
          areaId,
          recentAreaIds: [
            areaId,
            ...state.recentAreaIds.filter(id => id !== areaId),
          ].slice(0, MAX_RECENT_AREAS),
        })),
      markPermissionPrimerSeen: () => set({ hasSeenPermissionPrimer: true }),
    }),
    {
      name: 'location',
      storage: createJSONStorage(() => mmkvStorage),
    },
  ),
);
