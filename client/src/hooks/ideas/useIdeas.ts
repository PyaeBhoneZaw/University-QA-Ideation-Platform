import { showErrorMessage } from "../../utils/toastUtils";
import axios from "axios";
import { API_BASE_URL } from "../../utils/apiConfig";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { DisplayIdea } from "../../types/idea";
import React from "react";

export const useIdeas = () => {
  const {
    idealist,
    setIdeasList,
    setIdeaListLoading,
    ideaListLoading,
    ideaLoading,
    updateIdeaInList,
  } = useIdeaStore();

  const [voteLoading, setVoteLoading] = React.useState<{
    [ideaId: number]: boolean;
  }>({});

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
        return response.data.result;
      }
    } catch (error: any) {
      console.error("❌ Error fetching vote count:", error);
      showErrorMessage(error);
    }
    return null;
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

  const upVoteIdeaInList = async (ideaId: number) => {
    const index = idealist.findIndex((idea) => idea.id === ideaId);
    if (!idealist[index]) return;

    setVoteLoading((prev) => ({ ...prev, [ideaId]: true }));

    let initialUserVote = idealist[index]?.userVote;

    // Optimistic UI update
    if (idealist[index].userVote?.type === "UP") {
      updateIdeaInList(ideaId, {
        userVote: null,
        upCount: Math.max((idealist[index]?.upCount ?? 0) - 1, 0),
      });
    } else if (idealist[index].userVote?.type === "DOWN") {
      updateIdeaInList(ideaId, {
        userVote: {
          ...idealist[index].userVote,
          type: "UP",
          userId: idealist[index]?.userId,
        },
        upCount: (idealist[index].upCount ?? 0) + 1,
        downCount: Math.max((idealist[index]?.downCount ?? 0) - 1, 0),
      });
    } else {
      updateIdeaInList(ideaId, {
        userVote: {
          ...idealist[index].userVote,
          type: "UP",
          userId: idealist[index]?.userId,
        },
        upCount: (idealist[index]?.upCount ?? 0) + 1,
      });
    }

    try {
      const response = await axios.post(
        `${API_BASE_URL}/ideas/${ideaId}/vote/up`,
        {},
        { withCredentials: true }
      );

      if (!response?.data?.success) {
        console.error("Upvote failed");
      }

      console.log("Idea upvoted successfully:", response.data.result);
    } catch (error) {
      console.error("Error upvoting idea:", error);
      showErrorMessage(error);
      updateIdeaInList(ideaId, { userVote: initialUserVote });
    } finally {
      fetchVotes(ideaId);
      setVoteLoading((prev) => ({ ...prev, [ideaId]: false }));
    }
  };

  const downVoteIdeaInList = async (ideaId: number) => {
    const index = idealist.findIndex((idea) => idea.id === ideaId);
    if (!idealist[index]) return;
    let initialUserVote = idealist[index]?.userVote;
    setVoteLoading((prev) => ({ ...prev, [ideaId]: true }));

    // Optimistic UI update
    if (idealist[index].userVote?.type === "DOWN") {
      upVoteIdeaInList(ideaId, {
        userVote: null,
        downCount: Math.max((idealist[index]?.downCount ?? 0) - 1, 0),
      });
    } else if (idealist[index].userVote?.type === "UP") {
      updateIdeaInList(ideaId, {
        userVote: {
          ...idealist[index].userVote,
          type: "DOWN",
          userId: idealist[index]?.userId,
        },
        downCount: (idealist[index].downCount ?? 0) + 1,
        upCount: Math.max((idealist[index]?.upCount ?? 0) - 1, 0),
      });
    } else {
      updateIdeaInList(ideaId, {
        userVote: {
          ...idealist[index].userVote,
          type: "DOWN",
          userId: idealist[index]?.userId,
        },
        downCount: (idealist[index]?.downCount ?? 0) + 1,
      });
    }

    try {
      const response = await axios.post(
        `${API_BASE_URL}/ideas/${ideaId}/vote/down`,
        {},
        { withCredentials: true }
      );

      if (!response?.data?.success) {
        console.error("Upvote failed");
      }
      //getVotesCountByIdeaId(ideaId);
      console.log("Idea upvoted successfully:", response.data.result);
    } catch (error) {
      console.error("Error upvoting idea:", error);
      showErrorMessage(error);
      updateIdeaInList(ideaId, { userVote: initialUserVote });
    } finally {
      fetchVotes(ideaId);
      setVoteLoading((prev) => ({ ...prev, [ideaId]: false }));
    }
  };

  return {
    idealist,
    fetchIdeas,
    ideaListLoading,
    ideaLoading,
    voteLoading,
    upVoteIdeaInList,
    downVoteIdeaInList,
  };
};
