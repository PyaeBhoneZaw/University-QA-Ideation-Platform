import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface UserItem {
  id: string | null;
  role: string | null;
  fullname: string | null;
  email: string | null;
  phone: string | null;
  isDeleted: boolean | null;
  departmentId: number | null;
}

type UserState = {
  users: Record<string, UserItem>;
  addUser: (user: UserItem) => void;
  removeUser: (id: string) => void;
  updateUser: (id: string, updatedUser: Partial<UserItem>) => void;
  clearUsers: () => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      users: {},
      addUser: (user) =>
        set((state) => ({ users: { ...state.users, [user.id as string]: user } })),
      removeUser: (id) =>
        set((state) => {
          const updatedUsers = { ...state.users };
          delete updatedUsers[id];
          return { users: updatedUsers };
        }),
      updateUser: (id, updatedUser) =>
        set((state) => ({
          users: {
            ...state.users,
            [id]: { ...state.users[id], ...updatedUser },
          },
        })),
      clearUsers: () => set({ users: {} }),
    }),
    {
      name: "user-storage", // Key name in localStorage
      storage: createJSONStorage(() => sessionStorage), 
    }
  )
);
