import React from "react";
import { ContentContainer } from "../../styles/customStyles";
import IdeaCard from "./IdeaCard";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { useIdeas } from "../../hooks/ideas/useIdeas";
import { Typography } from "@mui/material";
import { useAuthStore } from "../../stores/useAuthStore";
import PreivewIdeasSkeleton from "../utils/PreivewIdeasSkeleton";
import useAcademicYears from "../../hooks/academic-years/useAcademicYears";
const IdeaLists = () => {
  const { idealist, ideaListLoading } = useIdeas();
  const { user } = useAuthStore();

  // Pagination
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(idealist.length / itemsPerPage);
  const slicedIdeas = idealist.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const { recentTerm, refreshAcademicYears } = useAcademicYears();

  return (
    <ContentContainer>
      {ideaListLoading && <PreivewIdeasSkeleton />}
      {!ideaListLoading && idealist && idealist.length > 0 ? (
        <>
          {slicedIdeas.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} currentUserId={user?.id} />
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
      ) : (
        <Typography variant="body1" color="secondary.light">
          No ideas available.
        </Typography>
      )}
    </ContentContainer>
  );
};

export default IdeaLists;
