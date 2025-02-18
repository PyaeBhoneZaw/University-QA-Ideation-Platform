import { Box, Button, Typography } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useAuthStore } from "../stores/useAuthStore";

const CoordinatorDashBoard = () => {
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
    <Box display="flex" gap={1}>
      <Typography variant="h5" color="secondary">
        Welcome back,
      </Typography>
      <Typography variant="h5" color="primary.dark">
        {user?.fullname.substring(0, user?.fullname.indexOf(" ") + 1)}
      </Typography>
      <Button
        variant="contained"
        color="error"
        onClick={handleLogout}
        sx={{ textTransform: "none", borderRadius: 2 }}
      >
        Logout
      </Button>
    </Box>
  );
};

export default CoordinatorDashBoard;
