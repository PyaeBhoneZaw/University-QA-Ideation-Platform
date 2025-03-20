import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import React from "react";
import useAdmin from "../../hooks/useAdmin";
import { CustomTextField, PasswordField } from "../../styles/customStyles";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useUserStore } from "../../stores/useUserStore";

interface StaffDialogProps {
  mode: "add" | "edit";
  open: boolean;
  onClose: () => void;
  onSave: () => void;
}

const StaffDialog = ({ mode, open, onClose, onSave }: StaffDialogProps) => {
  const [showPassword, setShowPassword] = React.useState(false);

  const { createNewStaff, handleUserFieldOnChange, phoneNumError } = useAdmin();
  const { staffLoading, user } = useUserStore();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    console.log(user);
    e.preventDefault();
    if (!user) {
      return;
    }

    if (mode === "add") {
      await createNewStaff(onClose);
    } else if (mode === "edit" && user) {
      //Edit Staff
    }
    onSave();
  };

  return (
    <Dialog
      fullScreen={fullScreen}
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          component: "form",
          onSubmit: async (e: React.FormEvent<HTMLFormElement>) => {
            await handleSave(e);
          },
        },
      }}
    >
      <DialogTitle
        fontFamily={theme.typography.fontFamily[1]}
        sx={{
          fontWeight: "bold",
          color: "secondary.main",
        }}
      >
        {mode === "add" ? "Register New Staff" : "Edit Staff Info"}
      </DialogTitle>
      <DialogContent dividers>
        <Box display="flex" justifyContent="center">
          <Box>
            <Box
              display="flex"
              flexDirection={{ xs: "column", md: "row" }}
              justifyContent="space-between"
              gap={2}
              flexWrap="wrap"
              pt={3}
              pb={1}
            >
              <Box
                display="flex"
                flexDirection="column"
                gap={1}
                width={{ xs: "100%", md: "45%" }}
              >
                <label htmlFor="fullname"> Name *</label>
                <CustomTextField
                  required
                  type="text"
                  name="fullname"
                  hiddenLabel
                  variant="outlined"
                  size="small"
                  color="secondary"
                  fullWidth
                  value={user?.fullname}
                  onChange={handleUserFieldOnChange}
                />
              </Box>
              <Box
                display="flex"
                flexDirection="column"
                gap={1}
                width={{ xs: "100%", md: "45%" }}
              >
                <label htmlFor="email"> Email Address *</label>
                <CustomTextField
                  required
                  type="email"
                  name="email"
                  hiddenLabel
                  variant="outlined"
                  size="small"
                  color="secondary"
                  fullWidth
                  value={user?.email}
                  onChange={handleUserFieldOnChange}
                />
              </Box>
            </Box>
            <Box
              display="flex"
              justifyContent="space-between"
              gap={2}
              flexWrap="wrap"
              py={1}
            >
              <Box
                display="flex"
                flexDirection="column"
                gap={1}
                width={{ xs: "100%", md: "45%" }}
              >
                <label htmlFor="phone"> Phone </label>
                <CustomTextField
                  slotProps={{
                    htmlInput: {
                      type: "tel",
                      pattern: "[0-9]*",
                      inputMode: "numeric",
                    },
                  }}
                  name="phone"
                  hiddenLabel
                  variant="outlined"
                  size="small"
                  color="secondary"
                  fullWidth
                  value={user.phone}
                  onChange={handleUserFieldOnChange}
                  helperText={
                    phoneNumError
                      ? "Number should be numeric and at least have 10 digits"
                      : ""
                  }
                  error={phoneNumError}
                />
              </Box>
              <Box
                display="flex"
                flexDirection="column"
                gap={1}
                width={{ xs: "100%", md: "45%" }}
              >
                <label htmlFor="password"> Password *</label>
                <PasswordField
                  required
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  size="small"
                  color="secondary"
                  fullWidth
                  value={user?.password}
                  onChange={handleUserFieldOnChange}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton onClick={handleShowPassword}>
                        {showPassword ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  }
                />
              </Box>
            </Box>
            <Box
              display="flex"
              justifyContent="space-between"
              gap={2}
              flexWrap="wrap"
              py={1}
            >
              <Box
                display="flex"
                flexDirection="column"
                gap={1}
                width={{ xs: "100%", md: "45%" }}
              >
                <label htmlFor="role"> Role *</label>
                <Select
                  labelId="staff-role"
                  name="role"
                  hiddenLabel
                  size="small"
                  color="secondary"
                  value={user?.role}
                  onChange={handleUserFieldOnChange}
                  required
                  sx={{ borderRadius: 3 }}
                >
                  <MenuItem value="QA_MANAGER">QA Manager</MenuItem>
                  <MenuItem value="QA_COOR">QA Coordinator</MenuItem>
                  <MenuItem value="STAFF">Staff</MenuItem>
                </Select>
              </Box>
              <Box
                display="flex"
                flexDirection="column"
                gap={1}
                width={{ xs: "100%", md: "45%" }}
              >
                <label htmlFor="departmentId">Department *</label>
                <Select
                  hiddenLabel
                  name="departmentId"
                  size="small"
                  color="secondary"
                  value={user.departmentId}
                  onChange={handleUserFieldOnChange}
                  required
                  sx={{ borderRadius: 3 }}
                >
                  <MenuItem value={1}>Computer Engineering</MenuItem>
                  <MenuItem value={2}>Health Science</MenuItem>
                  <MenuItem value={3}>English Language & Literature</MenuItem>
                  <MenuItem value={4}>Economics</MenuItem>
                </Select>
              </Box>
            </Box>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button
          type="submit"
          sx={{
            borderRadius: 2,
          }}
          color="secondary"
          variant="contained"
          disabled={staffLoading}
        >
          {staffLoading ? "Saving..." : "Register"}
        </Button>
        <Button
          sx={{
            borderRadius: 2,
            backgroundColor: "#A1A1A1",
            color: "#FFFFFF",
            "&:hover": { backgroundColor: "#777" },
          }}
          onClick={onClose}
          color="secondary"
        >
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default StaffDialog;
