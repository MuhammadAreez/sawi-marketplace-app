import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { mmkvStorage } from '../storage';
import { Session, User } from '../types/auth';

type AuthState = {
  session: Session | null;
  rememberMe: boolean;
  setSession: (session: Session, rememberMe: boolean) => void;
  updateUser: (user: User) => void;
  signOut: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      session: null,
      rememberMe: true,
      setSession: (session, rememberMe) => set({ session, rememberMe }),
      updateUser: user =>
        set(state =>
          state.session ? { session: { ...state.session, user } } : state,
        ),
      signOut: () => set({ session: null }),
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => mmkvStorage),
      partialize: state => ({
        rememberMe: state.rememberMe,
        session: state.rememberMe ? state.session : null,
      }),
    },
  ),
);
