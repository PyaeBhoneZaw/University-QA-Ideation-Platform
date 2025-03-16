import { create } from "zustand";
import { Idea, DisplayIdea } from "../types/idea";

type IdeaState = {
  //idea obj
  idea: Idea;
  ideaLoading: boolean;
  setIdea: (updatedIdea: Partial<Idea>) => void;
  setIdeaLoading: (loading: boolean) => void;
  clearIdea: () => void;
  //preivew idea list
  idealist: DisplayIdea[];
  ideaListLoading: boolean;
  setIdeasList: (ideas: DisplayIdea[]) => void;
  setIdeaListLoading: (loading: boolean) => void;
  updateIdeaInList: (id: number, updatedIdea: Partial<DisplayIdea>) => void;

  clearIdeas: () => void;
  //Idea interaction
  ideaOnFeed: DisplayIdea | null;
  ideaOnFeedLoading: boolean;
  setIdeaOnFeedLoading: (loading: boolean) => void;
  setIdeaOnFeed: (updatedIdea: Partial<DisplayIdea>) => void;
  clearIdeaOnFeed: () => void;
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

  //Posted ideas On Newsfeed
  ideaOnFeed: null,
  ideaOnFeedLoading: false,
  setIdeaOnFeedLoading: (loading: boolean) =>
    set({ ideaOnFeedLoading: loading }),

  setIdeaOnFeed: (updatedIdea: Partial<DisplayIdea>) =>
    set((state) => ({
      ideaOnFeed: state.ideaOnFeed
        ? { ...state.ideaOnFeed, ...updatedIdea }
        : (updatedIdea as DisplayIdea),
    })),

  clearIdeaOnFeed: () =>
    set({
      ideaOnFeed: null,
    }),
}));
