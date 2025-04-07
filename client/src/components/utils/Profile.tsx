"use client";

import React, { useState, useEffect } from "react";

import {
  Avatar,
  Box,
  Container,
  Paper,
  Typography,
  ThemeProvider,
  useMediaQuery,
  Divider,
  Button,
  Skeleton,
  Alert,
  Chip,
  alpha,
  useTheme,
} from "@mui/material";
import theme from "../../theme/theme";
import useAuth from "../../hooks/useAuth";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { DashboardPaperCard } from "../../styles/customStyles";
import { getStatusColor, getStatusLabel } from "../staff/StaffDetailInfo";

export const ProfileField = ({
  label,
  value,
  isMobile,
}: {
  label: string;
  value: string;
  isMobile: boolean;
}) => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: isMobile ? "flex-start" : "space-between",
          alignItems: isMobile ? "start" : "center",
          p: 2,
        }}
      >
        <Typography
          variant="body1"
          color="text.primary"
          fontWeight="bold"
          sx={{ flex: 1, minWidth: "120px" }}
        >
          {label}
        </Typography>
        <Typography
          variant="body1"
          color={theme.palette.grey[600]}
          sx={{ flex: 2, textAlign: "right", paddingRight: 2 }}
        >
          {value}
        </Typography>
      </Box>
      <Divider sx={{ borderColor: "#eee" }} />
    </>
  );
};

export default function UserProfile() {
  const { authme } = useAuth();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { idealist } = useIdeaStore();
  const theme = useTheme();

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      const data = await authme();
      if (data) {
        setUserData(data.result);
      } else {
        setError("Failed to fetch user data");
      }
      setLoading(false);
    };

    fetchUserData();
  }, []);

  const userIdeaCount = idealist.filter(
    (idea) => idea?.authorId === userData?.id
  ).length;

  const goBack = () => {
    window.history.back();
  };

  let notAdmin = userData?.role != "ADMIN";
  let notManager = userData?.role != "QA_MANAGER";
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <DashboardPaperCard sx={{ p: 5 }}>
          <Box sx={{ mb: 5, display: "flex", alignItems: "center" }}>
            <Skeleton
              variant="circular"
              width={60}
              height={60}
              sx={{ mr: 2.5 }}
            />
            <Box>
              <Skeleton variant="text" width={150} height={30} />
              <Skeleton variant="text" width={100} height={20} />
            </Box>
          </Box>

          <Box>
            {[...Array(5)].map((_, index) => (
              <Skeleton
                key={index}
                variant="rectangular"
                height={40}
                sx={{ mb: 2, borderRadius: 1 }}
              />
            ))}
          </Box>
        </DashboardPaperCard>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4, textAlign: "center" }}>
        <DashboardPaperCard sx={{ p: 5 }}>
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
          <Button
            color="secondary"
            variant="contained"
            onClick={() => window.location.reload()}
          >
            Retry
          </Button>
        </DashboardPaperCard>
      </Container>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <DashboardPaperCard sx={{ p: 5 }}>
          <Box
            sx={{
              mb: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              p: 2,
            }}
          >
            <Box display="flex" alignItems="center">
              <Avatar
                sx={{
                  width: 60,
                  height: 60,
                  bgcolor: "#4a4a5a",
                  mr: 2.5,
                }}
              />
              <Box>
                <Typography
                  variant="h6"
                  component="h1"
                  fontWeight="500"
                  color="secondary"
                >
                  {userData?.fullname}
                </Typography>
                <Typography
                  variant="body2"
                  color="primary.dark"
                  component="h1"
                  fontWeight="500"
                >
                  {userData?.role}
                </Typography>
              </Box>
            </Box>

            {userData?.role === "STAFF" && (
              <Chip
                label={getStatusLabel(
                  userData?.isBlocked,
                  userData?.isDisabled
                )}
                size="small"
                sx={{
                  height: "20px",
                  px: 1,
                  backgroundColor: alpha(
                    getStatusColor(
                      userData?.isBlocked,
                      userData?.isDisabled,
                      theme
                    ),
                    0.2
                  ),
                  color: getStatusColor(
                    userData?.isBlocked,
                    userData?.isDisabled,
                    theme
                  ),
                }}
              />
            )}
          </Box>

          <Box>
            <ProfileField
              label="Name"
              value={userData.fullname}
              isMobile={isMobile}
            />
            <ProfileField
              label="Email"
              value={userData.email}
              isMobile={isMobile}
            />
            {userData.departmentId !== null && notAdmin && notManager && (
              <ProfileField
                label="Department"
                value={`${userData.department?.name}`}
                isMobile={isMobile}
              />
            )}{" "}
            <ProfileField
              label="Phone No"
              value={userData.phone}
              isMobile={isMobile}
            />
            {userData.role === "STAFF" && (
              <ProfileField
                isMobile={isMobile}
                label="Total Submitted Ideas"
                value={`${userIdeaCount}`}
              />
            )}
            {userData.lastlogin && (
              <ProfileField
                label="Last Login"
                value="sample date"
                isMobile={isMobile}
              />
            )}
          </Box>

          <Box display="flex" justifyContent="center" mt={2}>
            <Button color="secondary" variant="contained" onClick={goBack}>
              BACK
            </Button>
          </Box>
        </DashboardPaperCard>
      </Container>
    </ThemeProvider>
  );
}
