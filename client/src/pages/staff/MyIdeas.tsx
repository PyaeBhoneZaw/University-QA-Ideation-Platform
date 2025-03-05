import React from "react";
import { ContentContainer, LoadingOverlay } from "../../styles/customStyles";
import {
  Box,
  CircularProgress,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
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

  // Pagination
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(myIdeas.length / itemsPerPage);
  const slicedIdeas = myIdeas.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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

        {!ideaListLoading && myIdeas && myIdeas.length > 0 ? (
          <>
            {myIdeas.map((myIdea) => {
              return (
                <IdeaCard
                  key={myIdea.id}
                  idea={myIdea}
                  currentUserId={myIdea.authorId}
                />
              );
            })}

            <Stack spacing={4} alignItems="center" sx={{ mt: 3 }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={(_, page) => setCurrentPage(page)}
                variant="outlined"
                shape="rounded"
              />
            </Stack>
          </>
        ) : (
          <Typography variant="body1" color="textSecondary">
            No ideas available.
          </Typography>
        )}
      </ContentContainer>
    </>
  );
};

export default MyIdeas;
