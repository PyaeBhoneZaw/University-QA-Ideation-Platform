import React from "react";
import { ContentContainer, LoadingOverlay } from "../../styles/customStyles";
import { CircularProgress, Typography } from "@mui/material";
import { useMyIdea } from "../../hooks/ideas/useMyIdea";
import IdeaCard from "../../components/ideas/IdeaCard";
import { useIdeas } from "../../hooks/ideas/useIdeas";
import PreivewIdeasSkeleton from "../../components/utils/PreivewIdeasSkeleton";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { useCategory } from "../../hooks/categories/useCategory";

const MyIdeas = () => {
  const { myIdeas, getMySubmittedIdeas } = useMyIdea();
  const { ideaListLoading, idea, clearIdea } = useIdeaStore();
  const { fetchIdeas } = useIdeas();
  const { fetchCategories } = useCategory();

  React.useEffect(() => {
    fetchIdeas();
    fetchCategories();
    clearIdea();
  }, []);

  React.useEffect(() => {
    console.log("ideaListLoading changed:", ideaListLoading);
    getMySubmittedIdeas();
  }, [ideaListLoading]);

  return (
    <>
      {idea.submitLoading && (
        <LoadingOverlay>
          <CircularProgress color="primary" />
        </LoadingOverlay>
      )}

      <ContentContainer>
        <Typography variant="h6" fontWeight="bold" mb={3}>
          My Submitted Ideas
        </Typography>
        {ideaListLoading && <PreivewIdeasSkeleton />}
        {!ideaListLoading &&
          myIdeas.map((myIdea) => {
            return (
              <IdeaCard
                key={myIdea.id}
                idea={myIdea}
                currentUserId={myIdea.authorId}
              />
            );
          })}
      </ContentContainer>
    </>
  );
};

export default MyIdeas;
