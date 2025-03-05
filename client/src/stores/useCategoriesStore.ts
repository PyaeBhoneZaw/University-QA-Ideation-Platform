import { create } from "zustand";
import { Category } from "../types/category";

type CategoryState = {
  // Single category obj
  category: Category | null;
  categoryLoading: boolean;
  setCategory: (updatedIdea: Partial<Category>) => void;
  setCategoryLoading: (loading: boolean) => void;
  clearCategory: () => void;

  // Category list
  categories: Category[];
  categoriesLoading: boolean;
  setCategories: (categories: Category[]) => void;
  updateCategoryList: (id: number, updatedCategory: Partial<Category>) => void;
  clearCategories: () => void;
  setCategoriesLoading: (loading: boolean) => void;
};

export const useCategoryStore = create<CategoryState>((set) => ({
  // Single selected obj
  category: null,
  categoryLoading: false,
  setCategory: (updatedCategory) =>
    set((state) => ({
      category: { ...state.category, ...updatedCategory } as Category,
    })),
  setCategoryLoading: (loading) => set({ categoryLoading: loading }),
  clearCategory: () => set({ category: null }),

  // Category list
  categories: [],
  categoriesLoading: false,
  setCategories: (categories) => set({ categories }),
  updateCategoryList: (id, updatedCategory) =>
    set((state) => ({
      categories: state.categories.map((category) =>
        category.id === id ? { ...category, ...updatedCategory } : category
      ),
    })),
  setCategoriesLoading: (loading) => set({ categoriesLoading: loading }),
  clearCategories: () => set({ categories: [] }),
}));
