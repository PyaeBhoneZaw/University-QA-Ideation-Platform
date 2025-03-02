export interface Idea {
  id: number | null;
  title: string | null;
  description: string | null;
  isAnonymous: boolean | null;
  attachFile: string | null;
  categoryId: number | null;
}

export interface Category {
  id: number | null;
  name: string | null;
  isDeleted: boolean | null;
}
