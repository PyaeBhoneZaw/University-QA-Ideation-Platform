"use client";

import React, { useState, useEffect } from "react";

import {
  Avatar,
  Box,
  Container,
  Typography,
  useMediaQuery,
  Divider,
  Button,
  Skeleton,
  Chip,
  alpha,
  useTheme,
} from "@mui/material";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import KeyIcon from "@mui/icons-material/Key";
import theme from "../../theme/theme";
import useAuth from "../../hooks/useAuth";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { DashboardPaperCard } from "../../styles/customStyles";
import { getStatusColor, getStatusLabel } from "../staff/StaffDetailInfo";
import { ProfileField } from "./ProfileField";

const SecurityFieldWithAction = ({
  isMobile,
  onChangePassword,
}: {
  isMobile: boolean;
  onChangePassword: () => void;
}) => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: isMobile ? "flex-start" : "space-between",
          alignItems: isMobile ? "flex-start" : "center",
          p: 2,
          gap: isMobile ? 1 : 0,
          background: alpha(theme.palette.secondary.light, 0.05),
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            minWidth: "120px",
          }}
        >
          <LockOutlinedIcon
            sx={{ mr: 1, color: theme.palette.secondary.main, fontSize: 20 }}
          />
          <Typography variant="body1" color="text.primary" fontWeight="bold">
            Password
          </Typography>
        </Box>

        {isMobile ? (
          <Box sx={{ width: "100%" }}>
            <Typography
              variant="body1"
              color={theme.palette.grey[600]}
              sx={{ mb: 1 }}
            >
              ••••••••
            </Typography>
            <Button
              variant="contained"
              color="warning"
              size="small"
              fullWidth
              startIcon={<KeyIcon />}
              onClick={onChangePassword}
              sx={{
                borderRadius: 2,
                textTransform: "none",
              }}
            >
              Change
            </Button>
          </Box>
        ) : (
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <Typography
              variant="body1"
              color={theme.palette.grey[600]}
              sx={{ mr: 2 }}
            >
              ••••••••
            </Typography>
            <Button
              variant="contained"
              color="warning"
              size="small"
              startIcon={<KeyIcon />}
              onClick={onChangePassword}
              sx={{
                borderRadius: 2,
                textTransform: "none",
                minWidth: "120px",
              }}
            >
              Change
            </Button>
          </Box>
        )}
      </Box>
      <Divider sx={{ borderColor: "#eee" }} />
    </>
  );
};

export default function UserProfile() {
  const { authme } = useAuth();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  // const [error, setError] = useState<string | null>(null);
  const { idealist } = useIdeaStore();
  const theme = useTheme();

  // Password change states
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenChangePassword = () => {
    setChangePasswordOpen(true);
    // Reset form fields and states
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordError(null);
    setPasswordSuccess(null);
  };

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      const data = await authme();
      if (data) {
        setUserData(data.result);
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

  let notAdmin = userData?.role !== "ADMIN";
  let notManager = userData?.role !== "QA_MANAGER";
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <DashboardPaperCard sx={{ p: 3 }}>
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

  return (
    <>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <DashboardPaperCard sx={{ p: { xs: 2, sm: 5 } }}>
          <Box
            sx={{
              mb: 5,
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "flex-start" : "center",
              justifyContent: "space-between",
              px: 2,
            }}
          >
            <Box
              display="flex"
              alignItems="center"
              width={isMobile ? "100%" : "auto"}
            >
              <Avatar
                sx={{
                  width: isMobile ? 50 : 60,
                  height: isMobile ? 50 : 60,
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
                  alignSelf: isMobile ? "flex-start" : "center",
                  mt: isMobile ? "2rem" : 0,
                  //ml: isMobile ? "4.5rem" : 0,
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
                value={userData.department?.name || ""}
                isMobile={isMobile}
              />
            )}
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
            {/* Password Change Field */}
            <SecurityFieldWithAction
              isMobile={isMobile}
              onChangePassword={handleOpenChangePassword}
            />
          </Box>

          <Box display="flex" justifyContent="center" mt={4}>
            <Button color="secondary" variant="contained" onClick={goBack}>
              BACK
            </Button>
          </Box>
        </DashboardPaperCard>
      </Container>

      {/* Change Password Dialog */}
    </>
  );
}
