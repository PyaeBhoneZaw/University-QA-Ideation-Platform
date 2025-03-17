import { Box, Typography } from "@mui/material";
import React from "react";
import IdeaLists from "../../components/ideas/IdeaLists";
import { useIdeas } from "../../hooks/ideas/useIdeas";
import { useCategory } from "../../hooks/categories/useCategory";

const IdeaSubmissions = () => {
  const { fetchIdeas } = useIdeas();
  const { fetchCategories } = useCategory();

  React.useEffect(() => {
    fetchIdeas();
    fetchCategories();
  }, []);

  return (
    <React.Fragment>
      <Box mx={{ xs: 2, sm: 6, md: 10 }}>
        <Typography variant="h5" color="secondary" fontWeight="bold">
          Idea Submissions
        </Typography>
      </Box>
      <IdeaLists />
    </React.Fragment>
  );
};

export default IdeaSubmissions;
