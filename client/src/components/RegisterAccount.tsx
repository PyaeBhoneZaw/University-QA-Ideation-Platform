import {
  Box,
  Card,
  CardContent,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";

const RegisterAccount = () => {
  return (
    <Box display="flex" gap={1}>
      <Card sx={{ width: "100%" }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold">
            Register New Staff
          </Typography>
          <Box py={2}>
            <Box
              display="flex"
              flexWrap="wrap"
              justifyContent="space-between"
              width="100%"
            >
              <Box display="flex" flexDirection="column" gap={2}>
                <label htmlFor="fullName">Full Name</label>
                <TextField
                  id="fullNamec"
                  hiddenLabel
                  variant="outlined"
                  size="small"
                  color="secondary"
                />
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RegisterAccount;
