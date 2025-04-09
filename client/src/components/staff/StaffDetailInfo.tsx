import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
  Avatar,
  useTheme,
  useMediaQuery,
  Chip,
  alpha,
  Theme,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { User } from "../../types/user";
import { ProfileField } from "../utils/ProfileField";

interface StaffDetailModalProps {
  open: boolean;
  onClose: () => void;
  staff: User | null;
}

export const getStatusColor = (
  isBlocked: boolean,
  isDisabled: boolean,
  theme: Theme
) => {
  if (isBlocked) return theme.palette.error.main;
  if (isDisabled) return theme.palette.warning.main;
  if (isDisabled && isBlocked) return theme.palette.error.main;
  return theme.palette.success.main;
};

export const getStatusLabel = (isBlocked: boolean, isDisabled: boolean) => {
  if (isBlocked && isDisabled) return "Blocked/Disabled";
  if (isBlocked) return "Blocked";
  if (isDisabled) return "Disabled";
  return "Active";
};

const StaffDetailModal: React.FC<StaffDetailModalProps> = ({
  open,
  onClose,
  staff,
}) => {
  const theme = useTheme();

  if (!staff) return null;

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={fullScreen}
      slotProps={{
        paper: {
          elevation: 3,
          sx: {
            borderRadius: 2,
            overflow: "hidden",
            minWidth: fullScreen ? "auto" : "550px",
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          backgroundColor: theme.palette.secondary.main,
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          py: 2,
        }}
      >
        <Typography variant="h6">Staff Details</Typography>
        <IconButton
          edge="end"
          color="inherit"
          onClick={onClose}
          aria-label="close"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3, m: 2 }}>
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
                {staff?.fullname}
              </Typography>
              <Typography
                variant="body2"
                color="primary.dark"
                component="h1"
                fontWeight="500"
              >
                {staff?.role}
              </Typography>
            </Box>
          </Box>

          {staff?.role === "STAFF" && (
            <Chip
              label={getStatusLabel(staff?.isBlocked, staff?.isDisabled)}
              size="small"
              sx={{
                height: "20px",
                px: 1,
                alignSelf: isMobile ? "flex-start" : "center",
                mt: isMobile ? "2rem" : 0,
                //ml: isMobile ? "4.5rem" : 0,
                backgroundColor: alpha(
                  getStatusColor(staff?.isBlocked, staff?.isDisabled, theme),
                  0.2
                ),
                color: getStatusColor(
                  staff?.isBlocked,
                  staff?.isDisabled,
                  theme
                ),
              }}
            />
          )}
        </Box>

        <Box>
          <ProfileField
            label="Name"
            value={staff.fullname}
            isMobile={isMobile}
          />
          <ProfileField label="Email" value={staff.email} isMobile={isMobile} />
          {staff.departmentId !== null && (
            <ProfileField
              label="Department"
              value={staff.department?.name || ""}
              isMobile={isMobile}
            />
          )}
          <ProfileField
            label="Phone No"
            value={staff.phone}
            isMobile={isMobile}
          />

          {staff?.lastlogin && (
            <ProfileField
              label="Last Login"
              value="sample date"
              isMobile={isMobile}
            />
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default StaffDetailModal;
