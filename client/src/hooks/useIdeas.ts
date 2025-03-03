import React, { useState, useCallback } from "react";
import { Idea } from "../types/idea";
import { showErrorMessage, showSuccessMessage } from "../utils/toastUtils";
import axios from "axios";
import { getAuthHeaders, API_BASE_URL } from "../utils/apiConfig";
import { useIdeaStore } from "../stores/useIdeaStore";
import { displayIdea } from "../types/idea";

export const useIdeas = () => {
  const { idea, setIdea, clearIdea, idealist, setIdeasList } = useIdeaStore();
  const [isLoading, setIsLoading] = useState(false);

  const API_URL = "http://localhost:3000/ideas";

  const submitNewIdea = async (e) => {
    e.preventDefault();
    const payload = {
      title: idea?.title,
      description: idea?.description,
      isAnonymous: idea?.isAnonymous,
      attachFile: idea?.attachFile,
      categoryId: idea?.categoryId,
    };
    try {
      const response = await axios.post(API_URL, payload, {
        headers: getAuthHeaders(),
        withCredentials: true,
      });
      console.log(response);
      if (response?.data?.success) {
        showSuccessMessage("Your idea is submitted");
      }
    } catch (error: any) {
      console.error(error);
      showErrorMessage(error);
    }
  };

  const fetchIdeas = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/ideas`, {
        headers: getAuthHeaders(),
        withCredentials: true,
      });
      if (response?.data?.success) {
        console.log("Ideas fetched successfully");
        setIdeasList(response.data.result.ideas as displayIdea[]);
      }
    } catch (error: any) {
      console.error("Error fetching ideas:", error);
    } finally {
      setIsLoading(false);
    }
  }, [setIdeasList]);
  

  return { idea, setIdea, idealist, fetchIdeas, isLoading };
};
