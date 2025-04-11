import { showErrorMessage } from "../../utils/toastUtils";
import axios from "axios";
import { API_BASE_URL } from "../../utils/apiConfig";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { DisplayIdea } from "../../types/idea";
import React, { useCallback } from "react";
import { debounce } from "@mui/material";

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
  const isVotingInProgressRef = React.useRef(false);

  const [isFetchingIdeas, setIsFetchingIdeas] = React.useState(false);

  const fetchIdeas = useCallback(
    async (filters?: {
      // isAnonymous?: boolean;
      // noComments?: boolean;
      categoryIds?: number[];
      orderStrategy?: "mostComments" | "mostRecent" | "popular" | "mostViewed";
      departmentIds?: number;
    }) => {
      if (isFetchingIdeas) {
        console.log("fetchIdeas already running - skipping");
        return;
      }

      console.log("fetchIdeas called");
      setIsFetchingIdeas(true);
      setIdeaListLoading(true);
      // Check categoryIds directly
      let categoryIds = filters?.categoryIds;
      console.log("categoryIds:", categoryIds);
      console.log("Is array?", Array.isArray(categoryIds));
      console.log("Length:", categoryIds?.length);

      const params: any = {
        ...filters,
      };

      if (typeof categoryIds === "string") {
        try {
          categoryIds = JSON.parse(categoryIds);
        } catch (e) {
          categoryIds = [];
        }
      }

      if (Array.isArray(categoryIds) && categoryIds.length > 0) {
        params.categoryIds = `[${categoryIds.join(",")}]`;
      } else {
        delete params.categoryIds;
      }
      try {
        const response = await axios.get(`${API_BASE_URL}/ideas`, {
          params,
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
        setIsFetchingIdeas(false);
      }
    },
    [setIdeasList, setIdeaListLoading, isFetchingIdeas]
  );

  const upVoteIdeaInList = async (ideaId: number) => {
    const index = idealist.findIndex((idea) => idea.id === ideaId);
    if (!idealist[index]) return;

    setVoteLoading((prev) => ({ ...prev, [ideaId]: true }));
    isVotingInProgressRef.current = true; // Set ref to true
    console.log("vote in progress", isVotingInProgressRef.current);
    let initialUserVote = idealist[index]?.userVote;

    // Optimistic UI update
    const updatedIdea = { ...idealist[index] };
    if (updatedIdea.userVote?.type === "UP") {
      updatedIdea.userVote = null;
      updatedIdea.upCount = Math.max((updatedIdea.upCount ?? 0) - 1, 0);
    } else if (updatedIdea.userVote?.type === "DOWN") {
      updatedIdea.userVote = {
        ...updatedIdea.userVote,
        type: "UP",
        userId: updatedIdea.userId,
      };
      updatedIdea.upCount = (updatedIdea.upCount ?? 0) + 1;
      updatedIdea.downCount = Math.max((updatedIdea.downCount ?? 0) - 1, 0);
    } else {
      updatedIdea.userVote = {
        ...updatedIdea.userVote,
        type: "UP",
        userId: updatedIdea.userId,
      };
      updatedIdea.upCount = (updatedIdea.upCount ?? 0) + 1;
    }

    updateIdeaInList(ideaId, updatedIdea);

    try {
      await new Promise((resolve) => setTimeout(resolve, 300));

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
      setVoteLoading((prev) => ({ ...prev, [ideaId]: false }));
      isVotingInProgressRef.current = false;
      console.log("vote in progress", isVotingInProgressRef.current);
    }
  };

  const downVoteIdeaInList = async (ideaId: number) => {
    const index = idealist.findIndex((idea) => idea.id === ideaId);
    if (!idealist[index]) return;
    let initialUserVote = idealist[index]?.userVote;
    setVoteLoading((prev) => ({ ...prev, [ideaId]: true }));
    isVotingInProgressRef.current = true; // Set ref to true
    console.log("vote in progress", isVotingInProgressRef.current);
    // Optimistic UI update
    const updatedIdea = { ...idealist[index] };
    if (updatedIdea.userVote?.type === "DOWN") {
      updatedIdea.userVote = null;
      updatedIdea.downCount = Math.max((updatedIdea.downCount ?? 0) - 1, 0);
    } else if (updatedIdea.userVote?.type === "UP") {
      updatedIdea.userVote = {
        ...updatedIdea.userVote,
        type: "DOWN",
        userId: updatedIdea.userId,
      };
      updatedIdea.downCount = (updatedIdea.downCount ?? 0) + 1;
      updatedIdea.upCount = Math.max((updatedIdea.upCount ?? 0) - 1, 0);
    } else {
      updatedIdea.userVote = {
        ...updatedIdea.userVote,
        type: "DOWN",
        userId: updatedIdea.userId,
      };
      updatedIdea.downCount = (updatedIdea.downCount ?? 0) + 1;
    }

    updateIdeaInList(ideaId, updatedIdea);

    console.log("UI IS UPDATED FIRST, loading started!");

    try {
      await new Promise((resolve) => setTimeout(resolve, 300));

      const response = await axios.post(
        `${API_BASE_URL}/ideas/${ideaId}/vote/down`,
        {},
        { withCredentials: true }
      );

      if (!response?.data?.success) {
        console.error("Downvote failed");
      }

      console.log("Idea downvoted successfully:", response.data.result);
      console.log("Calling try!");
    } catch (error) {
      console.log("Calling catch!");
      console.error("Error downvoting idea:", error);
      showErrorMessage(error);
      updateIdeaInList(ideaId, { userVote: initialUserVote });
    } finally {
      setVoteLoading((prev) => ({ ...prev, [ideaId]: false }));
      console.log("Loading paused");
      isVotingInProgressRef.current = false;
      console.log("vote in progress", isVotingInProgressRef.current);
    }
  };
  const debouncedFetchIdeas = useCallback(
    debounce((filters?: any) => fetchIdeas(filters), 300),
    [fetchIdeas]
  );

  return {
    idealist,
    fetchIdeas,
    debouncedFetchIdeas,
    ideaListLoading,
    ideaLoading,
    isFetchingIdeas,
    voteLoading,
    upVoteIdeaInList,
    downVoteIdeaInList,
  };
};
