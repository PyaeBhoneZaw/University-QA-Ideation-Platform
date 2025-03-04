import {
  Box,
  Button,
  CircularProgress,
  Typography,
  useTheme,
} from "@mui/material";
import React from "react";
import AddIcon from "@mui/icons-material/Add";
import { useAuthStore } from "../../stores/useAuthStore";
import { useMyIdea } from "../../hooks/ideas/useMyIdea";
import { ContentContainer, LoadingOverlay } from "../../styles/customStyles";
import IdeaLists from "../../components/ideas/IdeaLists";
import IdeaSubmissionDialog from "../../components/ideas/IdeaSubmissionDialog";
import { useIdeas } from "../../hooks/ideas/useIdeas";
import { useCategory } from "../../hooks/categories/useCategory";
import { useIdeaStore } from "../../stores/useIdeaStore";

const StaffDashBoard = () => {
  const [showDialog, setShowDialog] = React.useState<boolean>(false);

  const { user } = useAuthStore();
  const { clearIdea } = useIdeaStore();
  const { idea } = useMyIdea();
  const { fetchIdeas } = useIdeas();
  const { fetchCategories } = useCategory();

  React.useEffect(() => {
    fetchIdeas();
    fetchCategories();
    clearIdea();
  }, []);

  return (
    <React.Fragment>
      <Box mx={{ xs: 2, sm: 6, md: 10 }}>
        <Box display="flex" gap={1}>
          <Typography variant="h5" color="secondary">
            Welcome back,
          </Typography>
          <Typography variant="h5" color="primary.dark">
            {user?.fullname.substring(0, user?.fullname.indexOf(" ") + 1)}
          </Typography>
        </Box>

        <Box display="flex" justifyContent="flex-end" width="100%" mt={3}>
          <Button
            variant="contained"
            color="secondary"
            startIcon={<AddIcon />}
            onClick={() => setShowDialog(true)}
          >
            Post an idea
          </Button>
        </Box>
      </Box>
      <IdeaLists />
      <IdeaSubmissionDialog
        showDialog={showDialog}
        setShowDialog={setShowDialog}
        editIdea={null}
      />

      {idea.submitLoading && (
        <LoadingOverlay>
          <CircularProgress color="primary" />
        </LoadingOverlay>
      )}
    </React.Fragment>
  );
};

export default StaffDashBoard;
