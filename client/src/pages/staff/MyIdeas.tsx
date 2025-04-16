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
import IdeaSubmitBtn from "../../components/ideas/IdeaSubmitBtn";
import IdeaSubmissionDialog from "../../components/ideas/IdeaSubmissionDialog";

const MyIdeas = () => {
  const [showDialog, setShowDialog] = React.useState<boolean>(false);
  const { myIdeas, getMySubmittedIdeas } = useMyIdea();
  const { ideaListLoading, idea, clearIdea } = useIdeaStore();
  const { fetchIdeas } = useIdeas();
  const { fetchCategories } = useCategory();

  React.useEffect(() => {
    console.log("Is it me?");
    fetchIdeas();
    fetchCategories();
    clearIdea();
  }, []);

  React.useEffect(() => {
    console.log("ideaListLoading changed:", ideaListLoading);
    getMySubmittedIdeas();
    console.log(myIdeas);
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

      <IdeaSubmissionDialog
        showDialog={showDialog}
        onClose={() => setShowDialog(false)}
        editIdea={null}
      />

      <ContentContainer>
        <Typography variant="h6" fontWeight="bold" mb={3}>
          My Submitted Ideas
        </Typography>
        <Box my={3} display="flex" justifyContent="flex-end">
          <IdeaSubmitBtn setShowDialog={setShowDialog} />
        </Box>
        {ideaListLoading && <PreivewIdeasSkeleton />}

        {!ideaListLoading && myIdeas?.length > 0 && (
          <>
            {slicedIdeas.map((myIdea) => (
              <IdeaCard
                key={myIdea.id}
                idea={myIdea}
                currentUserId={myIdea.authorId}
              />
            ))}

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
        )}
        {!ideaListLoading &&
          (myIdeas && myIdeas.length === 0 ? (
            <Typography variant="body1" color="secondary.light">
              You haven't submitted any ideas yet...
            </Typography>
          ) : null)}
      </ContentContainer>
    </>
  );
};

export default MyIdeas;
