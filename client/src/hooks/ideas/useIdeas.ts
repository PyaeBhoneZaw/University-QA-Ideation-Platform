import { showErrorMessage } from "../../utils/toastUtils";
import axios from "axios";
import { API_BASE_URL } from "../../utils/apiConfig";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { DisplayIdea } from "../../types/idea";
import React, { useCallback } from "react";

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

  const fetchIdeas = useCallback(
    async (filters?: {
      isAnonymous?: boolean;
      noComments?: boolean;
      categoryIds?: string;
      orderStrategy?:
        | "mostComments"
        | "mostRecent"
        | "popular"
        | "mostViewed"
        | "by-department";
      departmentId?: number;
    }) => {
      setIdeaListLoading(true);

      try {
        const response = await axios.get(`${API_BASE_URL}/ideas`, {
          params: filters,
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
        console.error(
          "❌ Error fetching ideas:",
          error.response?.data || error
        );
        showErrorMessage(error);
        setIdeasList([]);
      } finally {
        setIdeaListLoading(false);
      }
    },
    [setIdeasList, setIdeaListLoading]
  );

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
      //fetchVotes(ideaId);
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
      updateIdeaInList(ideaId, {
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

      console.log("Idea upvoted successfully:", response.data.result);
    } catch (error) {
      console.error("Error upvoting idea:", error);
      showErrorMessage(error);
      updateIdeaInList(ideaId, { userVote: initialUserVote });
    } finally {
      //fetchVotes(ideaId);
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
