import { create } from "zustand";
import { Idea, displayIdea } from "../types/idea";

type IdeaState = {
  idea: Idea;
  setIdea: (updatedIdea: Partial<Idea>) => void;
  idea: Idea | null;
  setIdea: (idea: Idea) => void;
  idealist: displayIdea[];
  updateIdea: (updatedIdea: Partial<Idea>) => void;
  clearIdea: () => void;
  setIdeasList: (ideas: displayIdea[]) => void;
  updateIdeaInList: (id: number, updatedIdea: Partial<displayIdea>) => void;
  clearIdeas: () => void;
};

export const useIdeaStore = create<IdeaState>((set) => ({
  idea: {
    id: null,
    title: "",
    description: "",
    isAnonymous: false,
    rawFile: null,
    attachedFile: "",
    categoryIds: [],
    termsChecked: false,
    submitLoading: false,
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
        rawFile: null,
        attachedFile: "",
        categoryIds: [],
        termsChecked: false,
        submitLoading: false,
      },
    })),
}));
