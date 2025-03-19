import { Members } from "./user";
import { Category } from "./category";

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
  upCount: number;
  downCount: number;
  commentCount: number;
  views: number;
  userVote: userVote;
}

export interface IdeaAndCategory {
  ideaId: number;
  categoryId: number;
  category: Category;
}

interface userVote {
  userId: number;
  type: string;
}
