export interface Idea {
  id: number | null;
  title: string | null;
  description: string | null;
  isAnonymous: boolean | undefined;
  rawFile: File | null;
  attachedFile: string;
  categoryIds: number[];
  termsChecked: boolean | undefined;
  submitLoading: boolean;
}

export interface Category {
  id: number | null;
  name: string | null;
  isDeleted: boolean | null;
}
