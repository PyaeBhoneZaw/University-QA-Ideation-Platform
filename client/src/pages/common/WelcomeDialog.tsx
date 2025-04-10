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

  const getRoleMessage = (role: string) => {
    switch (role) {
      case "STAFF":
        return "Submit ideas and track their progress";
      case "QA_COORDINATOR":
        return "Manage department submissions and reporting";
      case "QA_MANAGER":
        return "Overview of all quality assurance activities";
      case "ADMIN":
        return "System administration and user management";
      default:
        return "Access the QA submission platform";
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <Avatar
            sx={{
              bgcolor: user.isFirstLogin
                ? theme.palette.success.main
                : theme.palette.info.main,
            }}
          >
            {user.isFirstLogin ? <LightbulbIcon /> : <AccessTimeIcon />}
          </Avatar>
          <Typography variant="h6">
            {user.isFirstLogin ? "Welcome to QA Platform" : "Welcome Back"}
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Typography sx={{ mb: 2 }}>Hello, {user.fullname}</Typography>

        <Typography variant="body2" color="text.secondary">
          {getRoleMessage(user.role)}
        </Typography>

        {!user.isFirstLogin && (
          <Box sx={{ mt: 2, p: 1, bgcolor: "grey.100", borderRadius: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Last login: {lastLoginFormatted}
            </Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="contained" size="small">
          {user.isFirstLogin ? "Get Started" : "Continue"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WelcomeDialog;
