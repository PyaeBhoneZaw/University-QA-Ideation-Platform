import React from "react";
import { Container } from "../styles/customStyles";
import { Box, Typography } from "@mui/material";

const AdminDashBoard = () => {
  let firstName: string = "Noah";
  return (
    <Box display="flex" gap={1}>
      <Typography variant="h5" color="secondary">
        Welcome back,
      </Typography>
      <Typography variant="h5" color="primary.dark">
        {firstName}
      </Typography>
    </Box>
  );
};

export default AdminDashBoard;
