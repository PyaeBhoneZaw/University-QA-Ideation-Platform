import { showErrorMessage } from "../../utils/toastUtils";
import axios from "axios";
import { API_BASE_URL } from "../../utils/apiConfig";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { DisplayIdea } from "../../types/idea";

export const useIdeas = () => {
  const {
    idealist,
    setIdeasList,
    setIdeaListLoading,
    ideaListLoading,
    ideaLoading,
    updateIdeaInList,
  } = useIdeaStore();

  const fetchVotes = async (ideaId: number) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/ideas/${ideaId}/vote/count`,
        {
          withCredentials: true,
        }
      );

      if (response?.data?.success) {
        console.log("✅ Vote count retrieved:", response.data.result);
        updateIdeaInList(ideaId, {
          upCount: response.data.result.upCount,
          downCount: response.data.result.downCount,
        });
      }
    } catch (error: any) {
      console.error("❌ Error fetching vote count:", error);
      showErrorMessage(error);
    }
  };

  const fetchIdeas = async () => {
    setIdeaListLoading(true);

    try {
      const response = await axios.get(`${API_BASE_URL}/ideas`, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        console.log("✅ Ideas fetched:", response.data.result.ideas);
        setIdeasList(response.data.result.ideas as DisplayIdea[]);
      } else {
        console.warn("⚠️ Unexpected response format:", response.data);
      }
    } catch (error: any) {
      console.error("❌ Error fetching ideas:", error.response?.data || error);
      showErrorMessage(error);
      setIdeasList([]); // Reset list on failure
    } finally {
      setIdeaListLoading(false);
    }
  };

  const voteOnIdea = async (ideaId: number, type: "UP" | "DOWN") => {
    const index = idealist.findIndex((i) => i.id === ideaId);
    if (index === -1) return console.warn("⚠️ Idea not found in list");

    const currentVote = idealist[index]?.userVote?.type;
    const isUpVote = currentVote === "UP";
    const isDownVote = currentVote === "DOWN";

    // Prepare the updated vote state
    let updatedVote = null;
    let upCount = idealist[index]?.upCount ?? 0;
    let downCount = idealist[index]?.downCount ?? 0;

    if (type === "UP") {
      if (isUpVote) {
        upCount = Math.max(upCount - 1, 0);
      } else {
        upCount += 1;
        if (isDownVote) downCount = Math.max(downCount - 1, 0);
        updatedVote = {
          type: "UP",
          userId: idealist[index]?.userVote?.userId ?? 0,
        };
      }
    } else {
      if (isDownVote) {
        downCount = Math.max(downCount - 1, 0);
      } else {
        downCount += 1;
        if (isUpVote) upCount = Math.max(upCount - 1, 0);
        updatedVote = {
          type: "DOWN",
          userId: idealist[index]?.userVote?.userId ?? 0,
        };
      }
    }

    // Update UI optimistically
    updateIdeaInList(ideaId, {
      userVote: updatedVote,
      upCount,
      downCount,
    });

    try {
      const response = await axios.post(
        `${API_BASE_URL}/ideas/${ideaId}/vote/${type.toLowerCase()}`,
        {},
        {
          withCredentials: true,
        }
      );

      if (!response?.data?.success) {
        console.error(`❌ ${type} vote failed`);
      } else {
        console.log(
          `✅ Idea ${type.toLowerCase()}voted successfully`,
          response.data.result
        );
      }
    } catch (error) {
      console.error(`❌ Error ${type.toLowerCase()}voting idea:`, error);
      showErrorMessage(error);
    } finally {
      fetchVotes(ideaId);
    }
  };

  return {
    idealist,
    fetchIdeas,
    ideaListLoading,
    ideaLoading,
    upVoteIdeaInList: (ideaId: number) => voteOnIdea(ideaId, "UP"),
    downVoteIdeaInList: (ideaId: number) => voteOnIdea(ideaId, "DOWN"),
  };
};
