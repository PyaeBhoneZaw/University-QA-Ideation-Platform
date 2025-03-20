import { create } from "zustand";
import { NewStaff } from "../types/user";

type UserState = {
  user: NewStaff;
  staffLoading: boolean;
  setUser: (user: Partial<NewStaff>) => void;
  setStaffLoading: (loading: boolean) => void;
  clearUser: () => void;
};

export const useUserStore = create<UserState>((set) => ({
  user: {} as NewStaff,
  staffLoading: false,
  setUser: (updatedUser) =>
    set((state) => ({
      user: { ...state.user, ...updatedUser },
    })),
  setStaffLoading: (staffLoading) => set({ staffLoading: staffLoading }),
  clearUser: () => set({ user: {} as NewStaff }),
}));
