import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  CircularProgress,
  Button,
  Box,
  DialogActions,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import useTerm from "../../hooks/terms/useTerm";

interface TermsDialogProps {
  open: boolean;
  onClose: () => void;
}

const TermsDialog: React.FC<TermsDialogProps> = ({ open, onClose }) => {
  const { htmlContent, loading, fetchTermsContent, updatedDate } = useTerm();

  React.useEffect(() => {
    fetchTermsContent();
  }, []);

  const theme = useTheme();
  //const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Dialog open={open} onClose={onClose} fullWidth fullScreen={true}>
      <DialogContent>
        {loading && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "200px",
            }}
          >
            <CircularProgress />
          </Box>
        )}
        {!loading && htmlContent && (
          <>
            <Typography
              variant="body2"
              fontSize={14}
              my={2}
              textAlign="right"
              color="primary.dark"
            >
              Updated Date: {updatedDate.split("T")[0]}
            </Typography>
            <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
          </>
        )}
        {!loading && !htmlContent && (
          <Typography variant="body1" color="secondary" align="center">
            No terms and conditions available.
          </Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button
          variant="contained"
          color="secondary"
          onClick={onClose}
          sx={{ borderRadius: 2, px: 4 }}
        >
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TermsDialog;
