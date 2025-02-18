import React from "react";
import { Container } from "../styles/customStyles";
import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const AdminDashBoard = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      await logout();
      navigate("/login");
    } catch (err: any) {
      console.log(err);
    }
  };

  let firstName: string = "Noah";
  return (
    <Box display="flex" gap={1}>
      <Typography variant="h5" color="secondary">
        Welcome back,
      </Typography>
      <Typography variant="h5" color="primary.dark">
        {firstName}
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

export default AdminDashBoard;
