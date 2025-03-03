import { create } from "zustand";
import { Idea, displayIdea } from "../types/idea";

type IdeaState = {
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
  idea: null,

  setIdea: (idea) => set(() => ({ idea })),

  updateIdea: (updatedIdea) =>
    set((state) => ({
      idea: state.idea ? { ...state.idea, ...updatedIdea } : null,
    })),

  clearIdea: () => set(() => ({ idea: null })),

  // Ideas List
  idealist: [],
  setIdeasList: (idealist) => set({ idealist }),
  updateIdeaInList: (id, updatedIdea) =>
    set((state) => ({
      idealist: state.idealist.map((idea) =>
        idea.id === id ? { ...idea, ...updatedIdea } : idea
      ),
    })),
  clearIdeas: () => set({ idealist: [] }),

}));
