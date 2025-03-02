import { create } from "zustand";
import { Idea } from "../types/idea";

type IdeaState = {
  idea: Idea | null;
  setIdea: (idea: Idea) => void;
  updateIdea: (updatedIdea: Partial<Idea>) => void;
  clearIdea: () => void;
};

export const useIdeaStore = create<IdeaState>((set) => ({
  idea: null,

  setIdea: (idea) => set(() => ({ idea })),

  updateIdea: (updatedIdea) =>
    set((state) => ({
      idea: state.idea ? { ...state.idea, ...updatedIdea } : null,
    })),

  clearIdea: () => set(() => ({ idea: null })),
}));
