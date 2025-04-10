import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Avatar,
  useTheme,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import timeAgo from "../../utils/helperFunctions";
import { User } from "../../types/user";

interface WelcomeDialogProps {
  user: User | null;
  open: boolean;
  onClose: () => void;
}

const WelcomeDialog: React.FC<WelcomeDialogProps> = ({
  user,
  open,
  onClose,
}) => {
  const theme = useTheme();

  if (!user) return null;

  const lastLoginFormatted = user.lastLogin ? timeAgo(user.lastLogin) : "N/A";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: { borderRadius: 2 },
        },
      }}
    >
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <Avatar
            sx={{
              bgcolor: "transparent",
            }}
          >
            {user.isFirstLogin ? (
              <LightbulbIcon color="success" />
            ) : (
              <AccessTimeIcon color="info" />
            )}
          </Avatar>
          <Typography
            variant="h6"
            color="text.primary"
            sx={{ fontWeight: 600 }}
          >
            {user.isFirstLogin ? "Welcome aboard!" : "Welcome back!"}
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Typography
          sx={{ mb: 1 }}
          variant="subtitle1"
          fontWeight="bold"
          color="text.primary"
        >
          Hello, {user.fullname}
        </Typography>

        {user.isFirstLogin ? (
          <Typography variant="body2" color="secondary.light">
            We're excited to have you here on QA Ideation Platform.
            <br /> Explore, Engage and Submit your creative ideas!
          </Typography>
        ) : (
          <Typography variant="body2" color="secondary.light">
            Good to see you again.{" "}
            {!user.isFirstLogin && `Your last login was ${lastLoginFormatted}`}
          </Typography>
        )}
      </DialogContent>

      <DialogActions sx={{ mt: 0, mb: 1 }}>
        <Button
          onClick={onClose}
          variant="contained"
          size="small"
          color={user?.isFirstLogin ? "success" : "secondary"}
        >
          {user.isFirstLogin ? "Get Started" : "Continue"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WelcomeDialog;
