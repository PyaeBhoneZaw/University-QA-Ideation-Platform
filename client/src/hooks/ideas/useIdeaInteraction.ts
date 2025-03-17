import axios from "axios";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { API_BASE_URL } from "../../utils/apiConfig";
import { showErrorMessage } from "../../utils/toastUtils";
import React from "react";

export const useIdeaInteraction = () => {
  const { ideaOnFeed, setIdeaOnFeed, ideaOnFeedLoading, setIdeaOnFeedLoading } =
    useIdeaStore();
  const [votesLoading, setVotesLoading] = React.useState<boolean>(false);

  const fetchIdeaById = async (ideaId: string) => {
    setIdeaOnFeedLoading(true);
    try {
      await axios
        .get(`${API_BASE_URL}/ideas/${ideaId}`, {
          withCredentials: true,
        })
        .then((res) => {
          if (res.data.success) {
            console.log("Idea fetched successfully:", res.data.result);
            setIdeaOnFeed(res.data.result);

            if (res.data.result.userVote != null) {
              if (res.data.result.userVote.type === "UP") {
                setIdeaOnFeed({ upvoted: true, downvoted: false });
              } else {
                setIdeaOnFeed({ upvoted: false, downvoted: true });
              }
            }
          }
        });
    } catch (error: any) {
      console.error(
        "Error fetching idea by ID:",
        error.response?.data || error
      );
      showErrorMessage(error);
    } finally {
      setIdeaOnFeedLoading(false);
    }
  };

  const upVoteIdea = async (ideaId: number) => {
    let initialUserVote = ideaOnFeed?.userVote;
    setVotesLoading(true);
    if (!ideaOnFeed) return;
    // Optimistic UI update
    if (ideaOnFeed.userVote?.type === "UP") {
      setIdeaOnFeed({
        userVote: null,
        upCount: Math.max((ideaOnFeed?.upCount ?? 0) - 1, 0),
      });
    } else if (ideaOnFeed.userVote?.type === "DOWN") {
      setIdeaOnFeed({
        userVote: {
          ...ideaOnFeed.userVote,
          type: "UP",
          userId: ideaOnFeed?.userId,
        },
        upCount: (ideaOnFeed.upCount ?? 0) + 1,
        downCount: Math.max((ideaOnFeed?.downCount ?? 0) - 1, 0),
      });
    } else {
      setIdeaOnFeed({
        userVote: {
          ...ideaOnFeed.userVote,
          type: "UP",
          userId: ideaOnFeed?.userId,
        },
        upCount: (ideaOnFeed?.upCount ?? 0) + 1,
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
      //getVotesCountByIdeaId(ideaId);
      console.log("Idea upvoted successfully:", response.data.result);
    } catch (error) {
      console.error("Error upvoting idea:", error);
      showErrorMessage(error);
      setIdeaOnFeed({ userVote: initialUserVote });
    } finally {
      setVotesLoading(false);
      getVotesCountByIdeaId(ideaId);
    }
  };

  const downVoteIdea = async (ideaId: number) => {
    let initialUserVote = ideaOnFeed?.userVote;
    setVotesLoading(true);
    if (!ideaOnFeed) return;
    // Optimistic UI update
    if (ideaOnFeed.userVote?.type === "DOWN") {
      setIdeaOnFeed({
        userVote: null,
        downCount: Math.max((ideaOnFeed?.downCount ?? 0) - 1, 0),
      });
    } else if (ideaOnFeed.userVote?.type === "UP") {
      setIdeaOnFeed({
        userVote: {
          ...ideaOnFeed.userVote,
          type: "DOWN",
          userId: ideaOnFeed?.userId,
        },
        downCount: (ideaOnFeed.downCount ?? 0) + 1,
        upCount: Math.max((ideaOnFeed?.upCount ?? 0) - 1, 0),
      });
    } else {
      setIdeaOnFeed({
        userVote: {
          ...ideaOnFeed.userVote,
          type: "DOWN",
          userId: ideaOnFeed?.userId,
        },
        downCount: (ideaOnFeed?.downCount ?? 0) + 1,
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
      setIdeaOnFeed({ userVote: initialUserVote });
    } finally {
      setVotesLoading(false);
      getVotesCountByIdeaId(ideaId);
    }
  };

  const getVotesCountByIdeaId = async (ideaId: number) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/ideas/${ideaId}/vote/count`,
        {
          withCredentials: true,
        }
      );
      if (response?.data?.success) {
        console.log("Vote count retrieved successfully:", response.data.result);
        setIdeaOnFeed({
          upCount: response.data.result.upCount,
          downCount: response.data.result.downCount,
        });
      }
    } catch (error: any) {
      console.error("Error getting vote count:", error);
      showErrorMessage(error);
    }
  };

  const interactions = {
    upVoteIdea,
    downVoteIdea,
    votesLoading,
    getVotesCountByIdeaId,
  };

  return { fetchIdeaById, ideaOnFeed, ideaOnFeedLoading, interactions };
};
