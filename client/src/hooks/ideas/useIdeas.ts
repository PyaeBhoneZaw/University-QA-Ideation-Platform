import { useCallback } from "react";
import { showErrorMessage } from "../../utils/toastUtils";
import axios from "axios";
import { API_BASE_URL } from "../../utils/apiConfig";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { DisplayIdea } from "../../types/idea";

export const useIdeas = () => {
  const { idealist, setIdeasList, setIdeaListLoading, ideaListLoading } =
    useIdeaStore();

  const fetchIdeas = async () => {
    setIdeaListLoading(true);

    try {
      const response = await axios.get(`${API_BASE_URL}/ideas`, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        console.log(
          "✅ Ideas fetched successfully:",
          response.data.result.ideas
        );
        setIdeasList(response.data.result.ideas as DisplayIdea[]);
      } else {
        console.warn("⚠️ Unexpected response format:", response.data);
      }
    } catch (error: any) {
      console.error("❌ Error fetching ideas:", error.response?.data || error);
      showErrorMessage(error);
      setIdeasList([]); // ✅ Clear the list on failure (optional)
    } finally {
      setIdeaListLoading(false);
    }
  };

  return { idealist, fetchIdeas, ideaListLoading };
};
