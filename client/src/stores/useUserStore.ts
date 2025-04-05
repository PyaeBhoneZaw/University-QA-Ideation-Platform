import { create } from "zustand";
import { NewStaff } from "../types/user";
import { User } from "../types/user";

type UserState = {
  user: NewStaff;
  staffLoading: boolean;
  setUser: (user: Partial<NewStaff>) => void;
  setStaffLoading: (loading: boolean) => void;
  clearUser: () => void;

  users: User[];
  staffsLoading: boolean;
  setUsers: (users: User[]) => void;
  updateUserList: (id: string, updatedUser: Partial<User>) => void;
  clearUsers: () => void;
  setStaffsLoading: (loading: boolean) => void;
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

  users: [],
  staffsLoading: false,
  setUsers: (users) => set({ users }),
  updateUserList: (id, updatedUser) =>
    set((state) => ({
      users: state.users.map((user) =>
        user.id === Number(id) ? { ...user, ...updatedUser } : user
      ),
    })),
  setStaffsLoading: (loading) => set({ staffsLoading: loading }),
  clearUsers: () => set({ users: [] }),
}));
