import axios from "axios";
import { useCategoryStore } from "../../stores/useCategoriesStore";
import { API_BASE_URL } from "../../utils/apiConfig";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import { Category } from "../../types/idea";
import React from "react";

export const useCategory = () => {
  const {
    categories,
    setCategoryLoading,
    setCategoriesLoading,
    setCategories,
    updateCategoryList,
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
  const createCategory = async (categoryName: string) => {
    setCategoryLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/categories`,
        {
          name: categoryName,
        },
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setCategories([...categories, response.data.result]);
        showSuccessMessage(`New category added, ${response.data.result.name}`);
      }
    } catch (error: any) {
      console.error("Error creating category:", error);
      showErrorMessage(error);
    } finally {
      setCategoryLoading(false);
    }
  };

  // Update an existing category
  const editCategory = async (
    categoryId: number,
    updatedData: Partial<Category>
  ) => {
    try {
      const response = await axios.put(
        `${API_BASE_URL}/categories/${categoryId}`,
        updatedData,
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        updateCategoryList(categoryId, updatedData);
        fetchCategories();
      }
    } catch (error: any) {
      console.error("Error updating category:", error);
      showErrorMessage(error);
    }
  };

  // Delete a category
  const deleteCategory = async (categoryId: number) => {
    try {
      await axios.delete(`${API_BASE_URL}/categories/${categoryId}`, {
        withCredentials: true,
      });
      setCategories(
        categories.filter((category) => category.id !== categoryId)
      );
      fetchCategories();
    } catch (error: any) {
      console.error("Error deleting category:", error);
      showErrorMessage(error);
    }
  };

  return {
    categories,
    fetchCategories,
    createCategory,
    editCategory,
    deleteCategory,
  };
};
