import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  TextField,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import KeyIcon from "@mui/icons-material/Key";
import React, { useState } from "react";
import useUpdatePassword from "../../hooks/useUpdatePassword";

type Password = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

interface ChangePasswordDialogProps {
  open: boolean;
  onClose: () => void;
  password: Password;
  passwordShow: { current: boolean; new: boolean; confirm: boolean };
  isSubmitting: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onTogglePasswordVisibility: (field: "current" | "new" | "confirm") => void;
  onSubmit: (onClose: () => void) => void;
}

const ChangePasswordDialog: React.FC<ChangePasswordDialogProps> = ({
  open,
  onClose,
  password,
  passwordShow,
  onChange,
  onTogglePasswordVisibility,
  onSubmit,
  isSubmitting,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Dialog open={open} onClose={onClose} fullScreen={isMobile} fullWidth>
      <DialogTitle
        sx={{
          borderBottom: "1px solid #eee",
          bgcolor: theme.palette.secondary.main,
          color: "#fff",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <KeyIcon fontSize="small" />
        Change Password
      </DialogTitle>
      <DialogContent sx={{ pt: 3, pb: 1, mt: 3 }}>
        <TextField
          margin="dense"
          label="Current Password"
          type={passwordShow?.current ? "text" : "password"}
          fullWidth
          color="secondary"
          name="oldPassword"
          value={password?.oldPassword}
          onChange={onChange}
          sx={{ mb: 2 }}
          slotProps={{
            inputLabel: {
              sx: {
                color: theme.palette.grey[400],
              },
            },
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => onTogglePasswordVisibility("current")}
                    edge="end"
                  >
                    {passwordShow?.current ? (
                      <VisibilityOffIcon />
                    ) : (
                      <VisibilityIcon />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          margin="dense"
          label="New Password"
          color="secondary"
          name="newPassword"
          type={passwordShow?.new ? "text" : "password"}
          fullWidth
          value={password?.newPassword}
          onChange={onChange}
          sx={{
            mb: 2,
          }}
          slotProps={{
            inputLabel: {
              sx: {
                color: theme.palette.grey[400],
              },
            },
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => onTogglePasswordVisibility("new")}
                    edge="end"
                  >
                    {passwordShow?.new ? (
                      <VisibilityOffIcon />
                    ) : (
                      <VisibilityIcon />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },

            formHelperText: {
              sx: {
                color: "primary.dark",
              },
            },
          }}
          helperText="Password must be at least 8 characters long"
        />
        <TextField
          margin="dense"
          label="Confirm New Password"
          color="secondary"
          name="confirmPassword"
          type={passwordShow?.confirm ? "text" : "password"}
          fullWidth
          value={password?.confirmPassword}
          onChange={onChange}
          slotProps={{
            inputLabel: {
              sx: {
                color: theme.palette.grey[400],
              },
            },
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => onTogglePasswordVisibility("confirm")}
                    edge="end"
                  >
                    {passwordShow?.confirm ? (
                      <VisibilityOffIcon />
                    ) : (
                      <VisibilityIcon />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 2 }}>
        <Button onClick={onClose} color="inherit" disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          onClick={() => onSubmit(onClose)}
          color="secondary"
          variant="contained"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ChangePasswordDialog;
