import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { User } from "../types/user";

export interface Session {
  id: number | null;
  token: string | null;
  expiredAt: string | null;
  userId: number | null;
}

type AuthState = {
  user: User | null;
  token: string | null;
  session: Session | null;
  login: (user: User, token: string, session: Session) => void;
  logout: () => void;
  setToken: (token: string) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      session: null,

      login: (user, token, session) => set(() => ({ user, token, session })),

      logout: () => {
        set(() => ({ user: null, token: null, session: null }));
        sessionStorage.removeItem("auth-storage");
        sessionStorage.removeItem("welcome_shown");
      },

      setToken: (token) =>
        set((state) => ({
          token,
          session: state.session ? { ...state.session, token } : null,
        })),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
