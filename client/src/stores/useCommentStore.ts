import { create } from "zustand";
import { CommentDisplay } from "../types/comment";

type CommentState = {
  // Edit Comment
  editedComment: CommentDisplay;
  editedCommentLoading: boolean;
  setEditedComment: (cmmt: Partial<CommentDisplay>) => void;
  setEditedCommentLoading: (loading: boolean) => void;
  clearEditedComment: () => void;

  // Comment list
  commentList: CommentDisplay[];
  commentListLoading: boolean;
  populateCommentLists: (cmmts: CommentDisplay[]) => void;
  addCommentToList: (cmmt: CommentDisplay) => void;
  clearCommentList: () => void;
  setCommentListLoading: (loading: boolean) => void;
};

export const useCommentStore = create<CommentState>((set) => ({
  //edited comment obj
  editedComment: {} as CommentDisplay,
  editedCommentLoading: false,
  setEditedComment: (cmmt) =>
    set((state) => ({
      editedComment: { ...state.editedComment, ...cmmt } as CommentDisplay,
    })),
  setEditedCommentLoading: (loading) => set({ editedCommentLoading: loading }),
  clearEditedComment: () => set({ editedComment: undefined }),

  // Comment list
  commentList: [],
  commentListLoading: false,
  populateCommentLists: (cmmts) => set({ commentList: cmmts }),
  addCommentToList: (cmmt) =>
    set((state) => ({
      commentList: [...state.commentList, cmmt],
    })),
  setCommentListLoading: (loading) => set({ commentListLoading: loading }),
  clearCommentList: () => set({ commentList: [] }),
}));
