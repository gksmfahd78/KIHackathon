import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SessionState {
  accessToken: string | null;
  refreshToken: string | null;
  setTokens: (accessToken: string, refreshToken: string) => void;
  clear: () => void;
}

export const useSessionStore = create<SessionState>()(persist(
  (set) => ({
    accessToken: null,
    refreshToken: null,
    setTokens: (accessToken, refreshToken) => set({ accessToken, refreshToken }),
    clear: () => set({ accessToken: null, refreshToken: null }),
  }),
  { name: 'wayo-session' },
));
