// src/types/category.ts
export interface Category {
  id: number | null;
  name: string | null;
  isDeleted: boolean | null;
}

export interface CategoryState {
  categories: Category[];
  loading: boolean;
  error: string | null;
}
