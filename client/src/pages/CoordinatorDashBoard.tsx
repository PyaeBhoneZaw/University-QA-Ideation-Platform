import { Box, Button, Typography } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useAuthStore } from "../stores/useAuthStore";
import WelcomeDialog from "./common/WelcomeDialog";

const CoordinatorDashBoard = () => {
  const { user } = useAuthStore();

  const [openDialog, setOpenDialog] = React.useState(false);
  React.useEffect(() => {
    if (user && !sessionStorage.getItem("welcome_shown")) {
      setOpenDialog(true);
      sessionStorage.setItem("welcome_shown", "true");
    }
  }, [user]);

  return (
    <React.Fragment>
      <Box display="flex" gap={1} mb={3} mt={2}>
        <Typography variant={"h5"} color="secondary">
          Welcome back,
        </Typography>
        <Typography variant={"h5"} color="primary.dark">
          {user?.fullname.substring(0, user?.fullname.indexOf(" ") + 1)}
        </Typography>
      </Box>
      <WelcomeDialog
        onClose={() => setOpenDialog(false)}
        open={openDialog}
        user={user}
      />
    </React.Fragment>
  );
};

export default CoordinatorDashBoard;
