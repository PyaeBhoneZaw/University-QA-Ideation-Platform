import { create } from "zustand";
import { Idea, DisplayIdea } from "../types/idea";

type IdeaState = {
  //idea obj
  idea: Idea;
  setIdea: (updatedIdea: Partial<Idea>) => void;
  updateIdea: (updatedIdea: Partial<Idea>) => void;
  clearIdea: () => void;
  //preivew idea list
  idealist: DisplayIdea[];
  setIdeasList: (ideas: DisplayIdea[]) => void;
  updateIdeaInList: (id: number, updatedIdea: Partial<DisplayIdea>) => void;
  clearIdeas: () => void;
};

export const useIdeaStore = create<IdeaState>((set) => ({
  // Idea object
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
  updateIdea: (updatedIdea) =>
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

  // Preivew Idea List
  idealist: [],
  setIdeasList: (ideas) => set({ idealist: ideas }),
  updateIdeaInList: (id, updatedIdea) =>
    set((state) => ({
      idealist: state.idealist.map((idea) =>
        idea.id === id ? { ...idea, ...updatedIdea } : idea
      ),
    })),
  clearIdeas: () => set({ idealist: [] }),
}));
