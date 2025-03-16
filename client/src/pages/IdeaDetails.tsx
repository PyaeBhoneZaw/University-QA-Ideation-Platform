import React from "react";
import { Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";
import { useIdeaInteraction } from "../hooks/ideas/useIdeaInteraction";
import { useIdeaStore } from "../stores/useIdeaStore";
import IdeaDetailCard from "../components/ideas/IdeaDetailCard";
import { useAuthStore } from "../stores/useAuthStore";
import { useComment } from "../hooks/comments/useComment";
import IdeaDetailCardSkeleton from "../components/ideas/IdeaDetailSkeleton";

const IdeaDetail = () => {
  const ideaId = useParams().ideaId;
  const { fetchIdeaById } = useIdeaInteraction();
  const { fetchAllComments } = useComment();
  const { ideaOnFeed, ideaOnFeedLoading } = useIdeaStore();
  const { user } = useAuthStore();

  React.useEffect(() => {
    if (ideaId) {
      fetchIdeaById(ideaId);
      fetchAllComments(Number(ideaId));
    }
  }, [ideaId]);

  React.useEffect(() => {
    console.log(ideaOnFeed);
  }, [ideaOnFeed, user]);

  return (
    <Box mx={{ xs: 2, sm: 6, md: 10 }}>
      {ideaOnFeed && !ideaOnFeedLoading && (
        <IdeaDetailCard idea={ideaOnFeed} currentUserId={user?.id} />
      )}
      {ideaOnFeedLoading && <IdeaDetailCardSkeleton />}
    </Box>
  );
};

export default IdeaDetail;
