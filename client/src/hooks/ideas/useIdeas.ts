import React, { useState, useCallback } from "react";
import { showErrorMessage } from "../../utils/toastUtils";
import axios from "axios";
import { getAuthHeaders, API_BASE_URL } from "../../utils/apiConfig";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { DisplayIdea } from "../../types/idea";

export const useIdeas = () => {
  const { idealist, setIdeasList } = useIdeaStore();
  const [isLoading, setIsLoading] = useState(false);

  const fetchIdeas = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/ideas`, {
        headers: getAuthHeaders(),
        withCredentials: true,
      });
      if (response?.data?.success) {
        console.log("Ideas fetched successfully");
        setIdeasList(response.data.result.ideas as DisplayIdea[]);
      }
    } catch (error: any) {
      console.error("Error fetching ideas:", error);
      showErrorMessage(error);
    } finally {
      setIsLoading(false);
    }
  }, [setIdeasList]);

  return { idealist, fetchIdeas, isLoading };
};
