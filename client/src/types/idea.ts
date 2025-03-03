export interface Idea {
  id: number | null;
  title: string | null;
  description: string | null;
  isAnonymous: boolean | undefined;
  attachedFile: File | null;
  categoryIds: number[];
  termsChecked: boolean | undefined;
}

export interface Category {
  id: number | null;
  name: string | null;
  isDeleted: boolean | null;
}
