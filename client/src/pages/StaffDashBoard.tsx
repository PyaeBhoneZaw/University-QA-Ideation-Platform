import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import React from "react";
import AddIcon from "@mui/icons-material/Add";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/useAuthStore";
import IdeaSubmissionForm from "../components/staff/IdeaSubmission";
import theme from "../theme/theme";
import { useMyIdea } from "../hooks/ideas/useMyIdea";
import { LoadingOverlay, Overlay } from "../styles/customStyles";

const StaffDashBoard = () => {
  const [showCreateDialog, setShowCreateDialog] = React.useState(false);
  const [showEditDialog, setShowEditDialog] = React.useState(false);
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const { user } = useAuthStore();

  const { submitNewIdea, idea } = useMyIdea();

  return (
    <React.Fragment>
      <Box display="flex" gap={1}>
        <Typography variant="h5" color="secondary">
          Welcome back,
        </Typography>
        <Typography variant="h5" color="primary.dark">
          {user?.fullname.substring(0, user?.fullname.indexOf(" ") + 1)}
        </Typography>
      </Box>

      <Box display="flex" justifyContent="flex-end" width="100%">
        <Button
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={() => setShowCreateDialog(true)}
        >
          Post an idea
        </Button>
      </Box>
      {idea.submitLoading && (
        <LoadingOverlay>
          <CircularProgress color="primary" />
        </LoadingOverlay>
      )}
      <Dialog
        fullScreen={fullScreen}
        open={showCreateDialog}
        onClose={() => setShowCreateDialog(false)}
        slotProps={{
          paper: {
            component: "form",
            onSubmit: (e: React.FormEvent<HTMLFormElement>) => {
              submitNewIdea(e);
              setShowCreateDialog(false);
            },
          },
        }}
      >
        <DialogTitle
          bgcolor={theme.palette?.secondary.main}
          color={theme.palette?.text.secondary}
        >
          New Idea Submission
        </DialogTitle>
        <DialogContent dividers>
          <IdeaSubmissionForm />
        </DialogContent>
        <DialogActions>
          <Button
            autoFocus
            type="submit"
            sx={{
              background: theme.palette?.secondary.main,
              color: theme.palette?.text.secondary,
            }}
          >
            Submit
          </Button>
          <Button
            sx={{ background: "#a1a1a1", color: "#fff" }}
            onClick={() => setShowCreateDialog(false)}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
};

export default StaffDashBoard;
