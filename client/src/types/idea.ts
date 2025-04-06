import { Category } from "./category";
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

export interface DisplayIdea {
  id: number;
  title: string;
  description: string;
  authorId: number;
  isAnonymous: boolean;
  attachedFile?: string;
  createdTime: string;
  updatedTime: string;
  author: Members;
  categories: IdeaAndCategory[];
  userId: number;
  upCount: number;
  downCount: number;
  commentCount: number;
  views: number;
  userVote: Vote | null;
  upvoted?: boolean; // current user upvoted
  downvoted?: boolean; // current user downvoted
}

export interface IdeaAndCategory {
  ideaId: number;
  categoryId: number;
  category: Category;
}

export interface Vote {
  userId: number | undefined;
  type: string;
}


// Types
interface ReportedIdea {
  id: number
  title: string
  description: string
}

interface ReportUser {
  id: number
  fullname: string
  email: string
}

export interface ReportedIdeaInfo {
  id: number
  ideaId: number
  reportedByUserId: number
  reason: string
  createdAt: string
  status: string
  idea: ReportedIdea
  reportedByUser: ReportUser
}