import axios from "axios";
import { API_BASE_URL } from "../utils/apiConfig";
import { showErrorMessage } from "../utils/errorObject";
import toast from "react-hot-toast";
import React from "react";

const useCategories = () => {
    const [loading, setLoading] = React.useState<boolean>(false);
    const [addLoading, setAddLoading] = React.useState<boolean>(false);

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_BASE_URL}/categories`, {
                withCredentials: true,
            });
            console.log(response);

            if (!response.data.success) {
                throw new Error("Failed to fetch categories");
            }
            return response.data;
        } catch (error: any) {
            showErrorMessage(error);
        } finally {
            setLoading(false);
        }
    };

    const createCategory = async (category: string) => {
        setAddLoading(true);
        try {
            const response = await axios.post(`${API_BASE_URL}/categories`,{ name: category },
                {
                    withCredentials: true,
                }
            );

            if (response?.data.success) {
                toast.success("New category added successfully!", {
                    icon: "👏",
                });
            }
            return response.data;
        } catch (error: any) {
            showErrorMessage(error);
        } finally {
            setAddLoading(false);
        }
    };

    const updateCategory = async (id: string, category: string) => {
        setLoading(true);
        try {
            const response = await axios.put(`${API_BASE_URL}/categories/${id}`,{ name: category },
                {
                    withCredentials: true,
                }
            );

            if (response?.data.success) {
                toast.success("Category updated successfully!", {
                    icon: "👏",
                });
            }
            return response.data;
        } catch (error: any) {
            showErrorMessage(error);
        } finally {
            setLoading(false);
        }
    };

    const deleteCategory = async (id: string) => {
        setLoading(true);
        try {
            const response = await axios.delete(`${API_BASE_URL}/categories/${id}`, {
                withCredentials: true,
            });

            if (response?.data.success) {
                toast.success("Category deleted successfully!", {
                    icon: "👏",
                });
            }
            return response.data;
        } catch (error: any) {
            showErrorMessage(error);
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        addLoading,
        fetchCategories,
        createCategory,
        updateCategory,
        deleteCategory,
    };
};

export default useCategories;
