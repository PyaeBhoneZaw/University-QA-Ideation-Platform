"use client";

import type React from "react";
import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  useMediaQuery,
  useTheme,
  Typography,
} from "@mui/material";
import { useReport } from "../hooks/ideas/useReport";

interface ReportDialogProps {
  open: boolean;
  onClose: () => void;
  ideaId: number;
}

const ReportDialog: React.FC<ReportDialogProps> = ({
  open,
  onClose,
  ideaId,
}) => {
  const [reason, setReason] = useState("");
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const { isReporting, reportIdea } = useReport();

  const handleSubmit = async () => {
    if (!reason.trim()) return;

    console.log("Reporting idea with reason:", reason, "ideaId:", ideaId);

    const success = await reportIdea(ideaId, reason);

    if (success) {
      setReason("");
      onClose();
    }
  };

  const handleCancel = () => {
    setReason("");
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleCancel}
      fullWidth
      maxWidth="sm"
      fullScreen={fullScreen}
    >
      <DialogTitle
        bgcolor={theme.palette?.secondary.main}
        color={theme.palette?.text.secondary}
      >
        Report Idea
      </DialogTitle>
      <DialogContent dividers>
        <Box
          sx={{
            backgroundColor: "#fff",
            p: 3,
            borderRadius: 1,
          }}
        >
          <Typography
            variant="body1"
            color="text.primary"
            fontWeight="bold"
            sx={{ mb: 2 }}
          >
            Report Reason
          </Typography>
          <TextField
            autoFocus
            multiline
            rows={4}
            fullWidth
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Please explain why you're reporting this idea..."
            variant="outlined"
            color="secondary"
            size="small"
            required
            sx={{ mb: 2 }}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button
          autoFocus
          onClick={handleSubmit}
          disabled={!reason.trim() || isReporting}
          sx={{
            background: theme.palette?.secondary.main,
            color: theme.palette?.text.secondary,
            "&:disabled": {
              background: "#ccc",
            },
          }}
        >
          {isReporting ? "Submitting..." : "Submit"}
        </Button>
        <Button
          onClick={handleCancel}
          sx={{
            background: "#a1a1a1",
            color: "#fff",
            "&:hover": { backgroundColor: "#777" },
          }}
        >
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ReportDialog;
