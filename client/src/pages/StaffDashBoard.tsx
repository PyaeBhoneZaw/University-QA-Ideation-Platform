import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import AddIcon from "@mui/icons-material/Add";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/useAuthStore";
import IdeaSubmissionForm from "../components/IdeaSubmission";
import theme from "../theme/theme";

const StaffDashBoard = () => {
  const [showCreateDialog, setShowCreateDialog] = React.useState(false);
  const [showEditDialog, setShowEditDialog] = React.useState(false);

  const navigate = useNavigate();
  const { logout } = useAuth();
  const { user } = useAuthStore();

  const handleLogout = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      await logout();
      navigate("/login");
    } catch (err: any) {
      console.log(err);
    }
  };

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
      {/* <Button
        variant="contained"
        color="error"
        onClick={handleLogout}
        sx={{ textTransform: "none", borderRadius: 2 }}
      >
        Logout
      </Button> */}
      <Box display="flex" justifyContent="flex-end" width="100%">
        <Button
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={() => setShowCreateDialog(true)}
        >
          Create Post
        </Button>
      </Box>
      <Dialog
        sx={{
          "& .MuiDialog-paper": {
            width: "100%",
            maxWidth: "620px",
          },
        }}
        open={showCreateDialog}
        onClose={() => setShowCreateDialog(false)}
        slotProps={{
          paper: {
            component: "form",
            onSubmit: (event: React.FormEvent) => {
              event.preventDefault();
              console.log("Create Post");
            },
          },
        }}
      >
        <DialogTitle
          bgcolor={theme.palette?.success.main}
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
