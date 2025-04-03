import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  useMediaQuery,
  useTheme
} from '@mui/material';

interface ReportDialogProps {
  open: boolean;
  onClose: () => void;
  ideaId: number;
}

const ReportDialog: React.FC<ReportDialogProps> = ({ open, onClose, ideaId }) => {
  const [reason, setReason] = useState('');
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);

    // Print the ideaId and reason as requested
    console.log('Reported idea:', ideaId, 'Reason:', reason);

    // Simulate API call with timeout
    setTimeout(() => {
      // Reset form and close dialog
      setReason('');
      setIsSubmitting(false);
      onClose();
    }, 500);
  };

  const handleCancel = () => {
    setReason('');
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
            p: 1,
            borderRadius: 1,
          }}
        >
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
          disabled={!reason.trim() || isSubmitting}
          sx={{
            background: theme.palette?.secondary.main,
            color: theme.palette?.text.secondary,
            "&:disabled": {
              background: "#ccc",
            },
          }}
        >
          {isSubmitting ? "Submitting..." : "Submit"}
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

