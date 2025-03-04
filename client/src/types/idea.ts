import { Members } from "./user";

export interface Idea {
  id: number | null;
  title: string | null;
  description: string | null;
  isAnonymous: boolean | undefined;
  rawFile: File | null;
  attachedFile: string;
  categoryIds: (number | null)[];
  termsChecked: boolean | undefined;
  submitLoading: boolean;
  isEditing: boolean;
}

export interface Category {
  id: number | null;
  name: string | null;
  isDeleted: boolean | null;
}

export interface DisplayIdea {
  id: number;
  title: string;
  description: string;
  authorId: number;
  isAnonymous: boolean;
  attachFile?: string;
  createdTime: string;
  updatedTime: string;
  author: Members;
  categories: IdeaAndCategory[];
  upvote: number;
  downvote: number;
  comments: number;
  views: number;
  upvoted?: boolean; // current user upvoted
  downvoted?: boolean; // current user downvoted
}

export interface IdeaAndCategory {
  ideaId: number;
  categoryId: number;
  category: Category;
}
