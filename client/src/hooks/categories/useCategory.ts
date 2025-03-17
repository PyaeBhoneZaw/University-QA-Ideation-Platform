import axios from "axios";
import { useCategoryStore } from "../../stores/useCategoriesStore";
import { API_BASE_URL } from "../../utils/apiConfig";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import { Category } from "../../types/category";

export const useCategory = () => {
  const {
    categories,
    categoriesLoading,
    setCategoryLoading,
    setCategoriesLoading,
    setCategories,
    clearCategory,
  } = useCategoryStore();

  // Fetch all categories
  const fetchCategories = async () => {
    setCategoriesLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/categories`, {
        withCredentials: true,
      });
      console.log("Categories fetched", response.data.result.categories);
      if (response.data.success && response.data.result.categories) {
        setCategories(response.data.result.categories);
      }
    } catch (error: any) {
      console.error("Error fetching categories:", error);
      showErrorMessage(error);
    } finally {
      setCategoriesLoading(false);
    }
  };

  // Create a new category
  const createCategory = async (
    categoryName: string,
    onSuccess?: () => void
  ) => {
    setCategoryLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/categories`,
        { name: categoryName },
        { withCredentials: true }
      );

      if (response.data.success) {
        setCategories([...categories, response.data.result]);
        showSuccessMessage(`New category added: ${response.data.result.name}`);
        if (onSuccess) onSuccess();
      }
    } catch (error: any) {
      console.error("Error creating category:", error);
      showErrorMessage(error);
    } finally {
      setCategoryLoading(false);
      clearCategory();
    }
  };

  // Update an existing category
  const editCategory = async (
    categoryId: number,
    updatedData: Partial<Category>,
    onSuccess?: () => void
  ) => {
    setCategoryLoading(true);
    try {
      const response = await axios.put(
        `${API_BASE_URL}/categories/${categoryId}`,
        updatedData,
        { withCredentials: true }
      );

      if (response.data.success) {
        setCategories(
          categories.map((category) =>
            category.id === categoryId
              ? { ...category, ...updatedData }
              : category
          )
        );
        fetchCategories();
        if (onSuccess) onSuccess();
      }
    } catch (error: any) {
      console.error("Error updating category:", error);
      showErrorMessage(error);
    } finally {
      setCategoryLoading(false);
      clearCategory();
    }
  };

  // Delete a category
  const deleteCategory = async (categoryId: number, onSuccess?: () => void) => {
    setCategoryLoading(true);
    try {
      const response = await axios.delete(
        `${API_BASE_URL}/categories/${categoryId}`,
        {
          withCredentials: true,
        }
      );
      if (response.data.success) {
        setCategories(
          categories.filter((category) => category.id !== categoryId)
        );
        fetchCategories();
        if (onSuccess) onSuccess();
      }
    } catch (error: any) {
      console.error("Error deleting category:", error);
      console.log(error);
      showErrorMessage(error);
    } finally {
      setCategoryLoading(false);
    }
  };

  return {
    createCategory,
    editCategory,
    deleteCategory,
    fetchCategories,
    categoriesLoading,
  };
};
