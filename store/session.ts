import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type SessionState = {
  token: string;
  userName: string;
  setToken: (token: string) => void;
  setUserName: (userName: string) => void;
  resetToken: () => void;
};

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      token: '',
      userName: '',
      setToken: (token) => set({ token }),
      setUserName: (userName) => set({ userName }),
      resetToken: () => set({ token: '', userName: '' }),
    }),
    {
      name: 'wvp-session',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
