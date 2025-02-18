import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import React from "react";
import useAdmin from "../hooks/useAdmin";
import theme from "../theme/theme";
import { CustomTextField, PasswordField } from "../styles/customStyles";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const RegisterAccount = () => {
  const {
    members,
    newStaff,
    getAllMembers,
    createNewStaff,
    resetAddNewStaff,
    handleNewStaffOnChange,
    loading,
  } = useAdmin();

  const [showPassword, setShowPassword] = React.useState(false);

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box px={4}>
      <Box
        display="flex"
        gap={1}
        justifyContent="center"
        alignItems="center"
        //margin="0 auto"
      >
        <Card sx={{ width: "100%" }} elevation={3}>
          <CardContent>
            <Box py={1} px={4}>
              <Typography
                variant="h5"
                fontWeight="bold"
                px={4}
                mb={2}
                fontFamily={theme.typography.fontFamily[1]}
              >
                Register New Staff
              </Typography>
              <Divider />
              <Box component="form" onSubmit={createNewStaff}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  gap={2}
                  flexWrap="wrap"
                  px={4}
                  pt={3}
                  pb={1}
                >
                  <Box
                    display="flex"
                    flexDirection="column"
                    gap={1}
                    width="45%"
                  >
                    <label htmlFor="fullName"> Name</label>
                    <CustomTextField
                      required
                      type="text"
                      name="fullName"
                      hiddenLabel
                      variant="outlined"
                      size="small"
                      color="secondary"
                      fullWidth
                      value={newStaff?.fullName}
                      onChange={handleNewStaffOnChange}
                    />
                  </Box>
                  <Box
                    display="flex"
                    flexDirection="column"
                    gap={1}
                    width="45%"
                  >
                    <label htmlFor="email"> Email Address</label>
                    <CustomTextField
                      required
                      type="email"
                      name="email"
                      hiddenLabel
                      variant="outlined"
                      size="small"
                      color="secondary"
                      fullWidth
                      value={newStaff?.email}
                      onChange={handleNewStaffOnChange}
                    />
                  </Box>
                </Box>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  gap={2}
                  flexWrap="wrap"
                  px={4}
                  py={1}
                >
                  <Box
                    display="flex"
                    flexDirection="column"
                    gap={1}
                    width="45%"
                  >
                    <label htmlFor="phone"> Phone </label>
                    <CustomTextField
                      type="tel"
                      name="phone"
                      hiddenLabel
                      variant="outlined"
                      size="small"
                      color="secondary"
                      fullWidth
                      value={newStaff?.phone}
                      onChange={handleNewStaffOnChange}
                    />
                  </Box>
                  <Box
                    display="flex"
                    flexDirection="column"
                    gap={1}
                    width="45%"
                  >
                    <label htmlFor="password"> Password</label>
                    <PasswordField
                      required
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      size="small"
                      color="secondary"
                      fullWidth
                      value={newStaff?.password}
                      onChange={handleNewStaffOnChange}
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
                  px={4}
                  py={1}
                >
                  <Box
                    display="flex"
                    flexDirection="column"
                    gap={1}
                    width="45%"
                  >
                    <label htmlFor="role"> Role</label>
                    <Select
                      labelId="staff-role"
                      name="role"
                      hiddenLabel
                      size="small"
                      color="secondary"
                      value={newStaff?.role}
                      onChange={handleNewStaffOnChange}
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
                    width="45%"
                  >
                    <label htmlFor="departmentId"> Department</label>
                    <Select
                      label="Department"
                      hiddenLabel
                      name="departmentId"
                      size="small"
                      color="secondary"
                      value={newStaff.departmentId}
                      onChange={handleNewStaffOnChange}
                      required
                      sx={{ borderRadius: 3 }}
                    >
                      <MenuItem value={1}>Computer Engineering</MenuItem>
                      <MenuItem value={2}>Health Science</MenuItem>
                      <MenuItem value={3}>
                        English Language & Literature
                      </MenuItem>
                      <MenuItem value={4}>Economics</MenuItem>
                    </Select>
                  </Box>
                </Box>
                <Box
                  p={4}
                  display="flex"
                  justifyContent="center"
                  alignItems="center"
                  gap={6}
                >
                  <Button
                    variant="contained"
                    color="secondary"
                    sx={{ borderRadius: 10, px: 4 }}
                    type="submit"
                  >
                    Save
                  </Button>
                  <Button
                    color="warning"
                    variant="contained"
                    onClick={resetAddNewStaff}
                    sx={{
                      borderRadius: 15,
                      px: 4,
                    }}
                  >
                    Reset
                  </Button>
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default RegisterAccount;
