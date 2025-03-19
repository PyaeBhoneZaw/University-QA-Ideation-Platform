"use client";

import type React from "react";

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
import theme from "../../theme/theme";
import { ThemeProvider } from "@mui/material/styles";
import { useState, useEffect, type ChangeEvent } from "react";
import { AcademicTerm, AcademicTermRequest } from "../../types/academic-term";

interface ClosureDatesDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (termData: AcademicTermRequest) => void;
  term?: AcademicTerm;
}

const ClosureDatesDialog: React.FC<ClosureDatesDialogProps> = ({
  open,
  onClose,
  onSave,
  term,
}) => {
  const [academicYear, setAcademicYear] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [closureDate, setClosureDate] = useState<string>("");
  const [finalDate, setFinalDate] = useState<string>("");
  const [errors, setErrors] = useState({
    academicYear: false,
    startDate: false,
    closureDate: false,
    finalDate: false,
  });

  // Determine if we're in edit mode
  const isEditMode = Boolean(term);

  // Helper function to format date for input value (YYYY-MM-DD)
  const formatDateForInput = (date: Date | string | undefined): string => {
    if (!date) return "";
    const d = new Date(date);
    return d.toISOString().split("T")[0];
  };

  // Reset form when dialog opens or term changes
  useEffect(() => {
    if (open) {
      if (term) {
        // Edit mode - populate with existing term data
        setAcademicYear(term.academicYear);
        setStartDate(formatDateForInput(term.startDate));
        setClosureDate(formatDateForInput(term.closureDate));
        setFinalDate(formatDateForInput(term.finalDate));
      } else {
        // Create mode - reset form
        setAcademicYear("");
        setStartDate("");
        setClosureDate("");
        setFinalDate("");
      }
      setErrors({
        academicYear: false,
        startDate: false,
        closureDate: false,
        finalDate: false,
      });
    }
  }, [open, term]);

  const validateForm = (): boolean => {
    const newErrors = {
      academicYear: false,
      startDate: false,
      closureDate: closureDate === "",
      finalDate: false,
    };

    if (isEditMode) {
      // In edit mode, validate only closure date
      if (
        closureDate &&
        finalDate &&
        new Date(closureDate) > new Date(finalDate)
      ) {
        newErrors.closureDate = true;
      }
    } else {
      // In create mode, validate all fields
      newErrors.academicYear = academicYear.trim() === "";
      newErrors.startDate = startDate === "";
      newErrors.finalDate = finalDate === "";

      if (
        startDate &&
        closureDate &&
        new Date(startDate) >= new Date(closureDate)
      ) {
        newErrors.closureDate = true;
      }
      if (
        closureDate &&
        finalDate &&
        new Date(closureDate) >= new Date(finalDate)
      ) {
        newErrors.finalDate = true;
      }
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error);
  };

  const handleSave = (): void => {
    if (validateForm()) {
      const termData: AcademicTermRequest = {
        id: term?.id,
        academicYear,
        startDate: new Date(startDate).toISOString(),
        closureDate: new Date(closureDate).toISOString(),
        finalDate: new Date(finalDate).toISOString(),
      };
      onSave(termData);
      onClose();
    }
  };

  const handleChange =
    (setter: React.Dispatch<React.SetStateAction<string>>) =>
    (e: ChangeEvent<HTMLInputElement>): void => {
      setter(e.target.value);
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
              backgroundColor: theme.palette?.primary?.light,
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: "bold",
            fontSize: "1.5rem",
            color: theme.palette?.text?.primary,
          }}
        >
          {isEditMode ? "Edit Closure Date" : "New Academic Term"}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <Typography
              variant="subtitle1"
              color={theme.palette?.text?.primary}
            >
              Academic Year Title
            </Typography>
            <TextField
              value={academicYear}
              onChange={handleChange(setAcademicYear)}
              fullWidth
              placeholder="Enter academic year title"
              error={errors.academicYear}
              helperText={
                errors.academicYear ? "Academic year is required" : ""
              }
              sx={{
                backgroundColor: "white",
              }}
              // Disable field when editing
              disabled={isEditMode}
              InputProps={{
                readOnly: isEditMode,
              }}
            />

            <Typography
              variant="subtitle1"
              color={theme.palette?.text?.primary}
            >
              Start Date
            </Typography>
            <TextField
              type="date"
              value={startDate}
              onChange={handleChange(setStartDate)}
              fullWidth
              error={errors.startDate}
              helperText={errors.startDate ? "Start date is required" : ""}
              sx={{
                backgroundColor: "white",
              }}
              disabled={isEditMode}
              InputProps={{
                readOnly: isEditMode,
              }}
            />

            <Grid2 container spacing={2}>
              <Grid2 size={{ xs: 6 }} component="div">
                <Typography
                  variant="subtitle1"
                  color={theme.palette?.text?.primary}
                >
                  Closure Date
                </Typography>
              </Grid2>
              <Grid2 size={{ xs: 6 }} component="div">
                <Typography
                  variant="subtitle1"
                  color={theme.palette?.text?.primary}
                >
                  Final Closure Date
                </Typography>
              </Grid2>
            </Grid2>

            <Grid2 container spacing={2}>
              <Grid2 size={{ xs: 6 }} component="div">
                <TextField
                  type="date"
                  value={closureDate}
                  onChange={handleChange(setClosureDate)}
                  fullWidth
                  error={errors.closureDate}
                  helperText={
                    errors.closureDate ? "Valid closure date is required" : ""
                  }
                  sx={{
                    backgroundColor: "white",
                  }}
                />
              </Grid2>
              <Grid2 size={{ xs: 6 }} component="div">
                <TextField
                  type="date"
                  value={finalDate}
                  onChange={handleChange(setFinalDate)}
                  fullWidth
                  error={errors.finalDate}
                  helperText={
                    errors.finalDate ? "Valid final date is required" : ""
                  }
                  sx={{
                    backgroundColor: "white",
                  }}
                  disabled={isEditMode}
                  InputProps={{
                    readOnly: isEditMode,
                  }}
                />
              </Grid2>
            </Grid2>
          </Box>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", gap: 9, mt: 2 }}>
          <Button
            onClick={handleSave}
            variant="contained"
            sx={{
              borderRadius: 4,
              color: theme.palette?.text?.secondary,
              backgroundColor: theme.palette?.secondary?.main,
              width: "100px",
            }}
          >
            Save
          </Button>
          <Button
            onClick={onClose}
            variant="contained"
            sx={{
              borderRadius: 4,
              color: theme.palette?.text?.secondary,
              backgroundColor: theme.palette?.secondary?.light,
              width: "100px",
            }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </ThemeProvider>
  );
};

export default ClosureDatesDialog;
