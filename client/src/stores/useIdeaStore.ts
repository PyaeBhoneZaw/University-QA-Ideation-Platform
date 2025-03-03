import { create } from "zustand";
import { Idea } from "../types/idea";

type IdeaState = {
  idea: Idea;
  setIdea: (updatedIdea: Partial<Idea>) => void;
  clearIdea: () => void;
};

export const useIdeaStore = create<IdeaState>((set) => ({
  idea: {
    id: null,
    title: "",
    description: "",
    isAnonymous: false,
    attachedFile: null,
    categoryIds: [],
    termsChecked: false,
  },

  setIdea: (updatedIdea) =>
    set((state) => ({
      idea: { ...state.idea, ...updatedIdea },
    })),

  clearIdea: () =>
    set(() => ({
      idea: {
        id: null,
        title: "",
        description: "",
        isAnonymous: false,
        attachFile: "",
        categoryId: null,
      },
    })),
}));
