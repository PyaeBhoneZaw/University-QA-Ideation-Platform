import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Button,
  Box,
} from "@mui/material";
import Grid2 from "@mui/material/Grid2";

import { ThemeProvider } from "@mui/material/styles";
import { useState } from "react";
import theme from "../../theme/theme";

interface ClosureDatesDialogProps {
  open: boolean;
  onClose: () => void;
}

export const ClosureDatesDialog = ({
  open,
  onClose,
}: ClosureDatesDialogProps) => {
  const [academicYear, setAcademicYear] = useState("");
  const [closureDate, setClosureDate] = useState("");
  const [finalClosureDate, setFinalClosureDate] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = () => {
    // save data logic here
    console.log("Academic Year:", academicYear);
    console.log("Closure Date:", closureDate);
    console.log("Final Closure Date:", finalClosureDate);
    console.log("Description:", description);
    onClose();
  };

  return (
    <ThemeProvider theme={theme}>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 3,
              padding: 2,
              backgroundColor: theme.palette?.background?.default,
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: "bold",
            fontSize: "1.5rem",
            color: theme.palette?.text?.secondary,
          }}
        >
          Closure Dates Setup
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography
              variant="subtitle1"
              color={theme.palette?.text?.secondary}
            >
              Academic Year Title
            </Typography>
            <TextField
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              fullWidth
              placeholder="Enter academic year title"
              slotProps={{
                input: { sx: { color: theme.palette?.text?.secondary } },
              }}
            />
            <Grid2 container spacing={2}>
              <Grid2 size={6} component="div">
                <Typography
                  variant="subtitle1"
                  color={theme.palette?.text?.secondary}
                >
                  Closure Dates
                </Typography>
              </Grid2>
              <Grid2 size={6} component="div">
                <Typography
                  variant="subtitle1"
                  color={theme.palette?.text?.secondary}
                >
                  Final Closure Dates
                </Typography>
              </Grid2>
            </Grid2>

            <Grid2 container spacing={2}>
              <Grid2 size={6} component="div">
                <TextField
                  type="date"
                  slotProps={{
                    inputLabel: { shrink: true },
                    input: { sx: { color: theme.palette?.text?.secondary } },
                  }}
                  value={closureDate}
                  onChange={(e) => setClosureDate(e.target.value)}
                  fullWidth
                />
              </Grid2>
              <Grid2 size={6} component="div">
                <TextField
                  type="date"
                  slotProps={{
                    inputLabel: { shrink: true },
                    input: { sx: { color: theme.palette?.text?.secondary } },
                  }}
                  value={finalClosureDate}
                  onChange={(e) => setFinalClosureDate(e.target.value)}
                  fullWidth
                />
              </Grid2>
            </Grid2>
            <Typography
              variant="subtitle1"
              color={theme.palette?.text?.secondary}
            >
              Description
            </Typography>
            <TextField
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              multiline
              rows={3}
              fullWidth
              placeholder="Enter a description"
              slotProps={{
                input: { sx: { color: theme.palette?.text?.secondary } },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", gap: 9 }}>
          <Button
            onClick={handleSave}
            variant="contained"
            sx={{ borderRadius: 4, backgroundColor: "#333", width: "100px" }}
          >
            Save
          </Button>
          <Button
            onClick={onClose}
            variant="contained"
            color="error"
            sx={{ borderRadius: 4, width: "100px" }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </ThemeProvider>
  );
};

export default ClosureDatesDialog;
