import { create } from "zustand";
import { Idea, DisplayIdea } from "../types/idea";

type IdeaState = {
  //idea obj
  idea: Idea;
  ideaLoading: boolean;
  setIdea: (updatedIdea: Partial<Idea>) => void;
  setIdeaLoading: (loading: boolean) => void;
  updateIdea: (updatedIdea: Partial<Idea>) => void;
  clearIdea: () => void;
  //preivew idea list
  idealist: DisplayIdea[];
  ideaListLoading: boolean;
  setIdeasList: (ideas: DisplayIdea[]) => void;
  setIdeaListLoading: (loading: boolean) => void;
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
    isEditing: false,
  },
  ideaLoading: false,
  setIdeaLoading: (loading) => set({ ideaListLoading: loading }),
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
        isEditing: false,
      },
    })),

  // Preivew Idea List
  idealist: [],
  ideaListLoading: false,
  setIdeasList: (ideas) => set({ idealist: ideas }),
  setIdeaListLoading: (loading) => set({ ideaListLoading: loading }),
  updateIdeaInList: (id, updatedIdea) =>
    set((state) => ({
      idealist: state.idealist.map((idea) =>
        idea.id === id ? { ...idea, ...updatedIdea } : idea
      ),
    })),
  clearIdeas: () => set({ idealist: [] }),
}));
