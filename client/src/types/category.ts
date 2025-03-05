// src/types/category.ts
export interface Category {
    id: string;
    name: string;
  }
  
  export interface CategoryState {
    categories: Category[];
    loading: boolean;
    error: string | null;
  }