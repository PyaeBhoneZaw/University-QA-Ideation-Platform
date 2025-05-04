"use client";

import type React from "react";
import { useState, useEffect, useMemo } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  IconButton,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useMediaQuery,
  Tooltip,
  Stack,
  Alert,
  Divider,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  Edit,
  Add,
  CalendarMonth,
  School,
  History,
  DeleteForever,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import dayjs from "dayjs";
import { AcademicTerm, AcademicTermUpdate } from "../../types/academic-term";
import useAcademicYears from "../../hooks/academic-years/useAcademicYears";
import {
  BodyTableCell,
  CustomTableCell,
  DashboardPaperCard,
} from "../../styles/customStyles";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import axios from "axios";
import { API_BASE_URL } from "../../utils/apiConfig";

interface ValidationErrors {
  academicYear?: string;
  startDate?: string;
  closureDate?: string;
  finalDate?: string;
}

const Planning: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const {
    terms,
    loading,
    refreshAcademicYears,
    createAcademicYear,
    updateAcademicYear,
  } = useAcademicYears();

  // State for academic years data
  const [activeYear, setActiveYear] = useState<AcademicTerm | null>(null);
  const [historyYears, setHistoryYears] = useState<AcademicTerm[]>([]);

  // State for editing
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [editedYear, setEditedYear] = useState<AcademicTerm | null>(null);

  // State for validation errors.
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>(
    {}
  );

  useEffect(() => {
    // Calculate currentDate inside the effect to get the current time on each run
    const currentDate = new Date();

    const active =
      terms.find((year) => {
        const startDate = new Date(year.startDate);
        const finalDate = new Date(year.finalDate);
        return currentDate >= startDate && currentDate <= finalDate;
      }) || null;

    setActiveYear(active);
    const history = terms.filter((year) => year.id !== (active?.id || -1));
    setHistoryYears(history);
  }, [terms]);

  useEffect(() => {
    refreshAcademicYears();
  }, [refreshAcademicYears]);

  // Handle edit button click
  const handleEdit = () => {
    if (activeYear) {
      setEditedYear({ ...activeYear });
      setIsEditing(true);
      setValidationErrors({});
    }
  };

  const handleTerminate = () => {
    if (activeYear) {
      terminateAcademicYear();
    }
  };

  //Demo
  const terminateAcademicYear = async () => {
    try {
      const res = await axios.post(
        `${API_BASE_URL}/academic-years/end`,
        {},
        {
          withCredentials: true,
        }
      );
      console.log(res);
      showSuccessMessage("Academic Year terminated for demonstration purpose");
      window.location.reload();
    } catch (error) {
      console.error(error);
      showErrorMessage(error);
    }
  };

  // Handle create button click
  const handleCreate = () => {
    setEditedYear({
      id: Math.max(0, ...terms.map((y) => y.id)) + 1,
      academicYear: "",
      startDate: new Date().toISOString(),
      closureDate: new Date().toISOString(),
      finalDate: new Date().toISOString(),
    });
    setIsCreating(true);
    setValidationErrors({});
  };

  // Validate dates before saving
  const validateDates = (): boolean => {
    if (!editedYear) return false;

    const errors: ValidationErrors = {};
    const startDate = new Date(editedYear.startDate);
    const closureDate = new Date(editedYear.closureDate);
    const finalDate = new Date(editedYear.finalDate);

    if (!editedYear.academicYear) {
      errors.academicYear = "Academic Term Title is Required";
    }

    // Check if start date is before closure date
    if (startDate >= closureDate) {
      errors.closureDate = "Closure date must be after start date";
    }

    // Check if closure date is before final date
    if (closureDate >= finalDate) {
      errors.finalDate = "Final date must be after closure date";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle save button click
  const handleSave = async () => {
    if (editedYear && validateDates()) {
      try {
        let updateData: AcademicTermUpdate = {
          closureDate: editedYear?.closureDate || "",
        };

        if (isEditing && activeYear) {
          // Include only changed fields
          if (editedYear.academicYear !== activeYear.academicYear) {
            updateData.academicYear = editedYear.academicYear;
          }
          if (editedYear.startDate !== activeYear.startDate) {
            updateData.startDate = editedYear.startDate;
          }
          if (editedYear.closureDate !== activeYear.closureDate) {
            updateData.closureDate = editedYear.closureDate;
          }
          if (editedYear.finalDate !== activeYear.finalDate) {
            updateData.finalDate = editedYear.finalDate;
          }

          // Check if there are no changes
          if (Object.keys(updateData).length === 0) {
            handleCancel();
            return;
          }
        } else if (isCreating) {
          // For creation, include all required fields
          updateData = {
            academicYear: editedYear.academicYear,
            startDate: editedYear.startDate,
            closureDate: editedYear.closureDate,
            finalDate: editedYear.finalDate,
          };
        }

        if (isCreating) {
          await createAcademicYear(updateData);
        } else if (isEditing) {
          await updateAcademicYear(editedYear.id, updateData);
        }

        await refreshAcademicYears();
        setIsEditing(false);
        setIsCreating(false);
        setEditedYear(null);
        setValidationErrors({});
      } catch (error) {
        console.error("Operation failed:", error);
      }
    }
  };

  // Handle cancel button click
  const handleCancel = () => {
    setIsEditing(false);
    setIsCreating(false);
    setEditedYear(null);
    setValidationErrors({});
  };

  // Updated handleInputChange function with proper date adjustments.
  const handleInputChange = (field: keyof AcademicTerm, value: any) => {
    if (editedYear) {
      let updatedValue = value;

      if (value instanceof Date || value?.$d) {
        const newDate = value instanceof Date ? value : value.$d;
        updatedValue = newDate.toISOString();
      }

      const updatedYear = {
        ...editedYear,
        [field]: updatedValue,
      };

      setEditedYear(updatedYear);

      // Clear error for this field if present.
      if (validationErrors[field as keyof ValidationErrors]) {
        setValidationErrors({
          ...validationErrors,
          [field]: undefined,
        });
      }
    }
  };

  const currentDate = useMemo(() => new Date(), []);
  const today = dayjs(currentDate);

  // Check if a date is in the past
  const isDatePassed = (dateStr: string) => {
    const date = new Date(dateStr);
    return date < currentDate;
  };

  // Format date for display
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      });
    } catch (e) {
      return "Invalid date";
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          maxWidth: 1200,
          margin: isMobile ? "0 auto" : "0 4rem",
          p: isMobile ? 1 : 4,
        }}
      >
        <Typography
          variant={isMobile ? "h6" : "h5"}
          component="h1"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: theme.palette.secondary.main,
            display: "flex",
            alignItems: "center",
            mb: 4,
          }}
        >
          <School sx={{ mr: 1 }} /> Academic Term Management
        </Typography>

        {/* Active Academic Term Section */}
        <DashboardPaperCard
          elevation={3}
          sx={{
            mb: 4,
            p: 0,
            borderRadius: 2,
            overflow: "hidden",
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          <Box
            sx={{
              //bgcolor: theme.palette.grey[800],
              color: "secondary",
              py: 2,
              px: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography
              variant={isMobile ? "h6" : "h5"}
              fontWeight="bold"
              sx={{
                display: "flex",
                alignItems: "center",
                fontFamily: theme.typography.fontFamily[1],
              }}
            >
              Active Academic Term
            </Typography>

            {activeYear && !isEditing && !isCreating && (
              <Box display="flex" gap={2}>
                <Tooltip title="Edit Academic Term">
                  <IconButton
                    color="inherit"
                    onClick={handleEdit}
                    size="small"
                    sx={{
                      bgcolor: "rgba(255,255,255,0.1)",
                      "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                    }}
                  >
                    <Edit />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Terminate Academic Term">
                  <IconButton
                    color="error"
                    onClick={handleTerminate}
                    size="small"
                    sx={{
                      bgcolor: "rgba(255,255,255,0.1)",
                      "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                    }}
                  >
                    <DeleteForever />
                  </IconButton>
                </Tooltip>
              </Box>
            )}
          </Box>
          <Divider sx={{ mx: 3 }} />
          {!activeYear && !isCreating ? (
            <Box sx={{ p: 4, textAlign: "center" }}>
              <Typography
                variant="body1"
                p={3}
                color="text.primary"
                gutterBottom
              >
                No active academic term found.
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleCreate}
                sx={{ mt: 2 }}
                color="success"
              >
                Create New Term
              </Button>
            </Box>
          ) : (
            <Box sx={{ p: 3 }}>
              {Object.values(validationErrors).some((error) => error) && (
                <Alert severity="error" sx={{ mb: 3 }}>
                  Please correct the validation errors before saving.
                </Alert>
              )}

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 500 }}>
                  Academic Term Title
                </Typography>
                <TextField
                  size="small"
                  fullWidth
                  placeholder="Enter academic term title"
                  value={
                    isEditing || isCreating
                      ? editedYear?.academicYear
                      : activeYear?.academicYear
                  }
                  onChange={(e) =>
                    handleInputChange("academicYear", e.target.value)
                  }
                  disabled={!(isEditing || isCreating)}
                  variant="outlined"
                  sx={{
                    bgcolor: "white",
                    "& .MuiOutlinedInput-root": {
                      "&.Mui-focused fieldset": {
                        borderColor: "secondary.main",
                      },
                    },
                  }}
                  error={!!validationErrors.academicYear}
                  helperText={validationErrors.academicYear}
                  required
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 500 }}>
                  Start Date
                </Typography>
                <DatePicker
                  value={dayjs(
                    isEditing || isCreating
                      ? editedYear?.startDate
                      : activeYear?.startDate
                  )}
                  onChange={(newValue) =>
                    newValue && handleInputChange("startDate", newValue)
                  }
                  disabled={
                    !(isEditing || isCreating) ||
                    (isEditing && isDatePassed(activeYear?.startDate || ""))
                  }
                  format="MM/DD/YYYY"
                  minDate={today}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      variant: "outlined",
                      placeholder: "mm / dd / yyyy",
                      required: true,
                      size: "small",
                      sx: {
                        bgcolor: "white",
                        "& .MuiOutlinedInput-root": {
                          "&.Mui-focused fieldset": {
                            borderColor: "secondary.main",
                          },
                        },
                      },
                    },
                  }}
                />
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography
                    variant="subtitle1"
                    sx={{ mb: 1, fontWeight: 500 }}
                  >
                    Closure Date
                  </Typography>
                  <DatePicker
                    value={dayjs(
                      isEditing || isCreating
                        ? editedYear?.closureDate
                        : activeYear?.closureDate
                    )}
                    onChange={(newValue) =>
                      newValue && handleInputChange("closureDate", newValue)
                    }
                    disabled={
                      !(isEditing || isCreating) ||
                      (isEditing && isDatePassed(activeYear?.closureDate || ""))
                    }
                    format="MM/DD/YYYY"
                    minDate={today}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        variant: "outlined",
                        placeholder: "mm / dd / yyyy",
                        size: "small",
                        sx: {
                          bgcolor: "white",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "secondary.main",
                            },
                          },
                        },
                        required: true,
                        error: !!validationErrors.closureDate,
                        helperText: validationErrors.closureDate,
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography
                    variant="subtitle1"
                    sx={{ mb: 1, fontWeight: 500 }}
                  >
                    Final Closure Date
                  </Typography>
                  <DatePicker
                    value={dayjs(
                      isEditing || isCreating
                        ? editedYear?.finalDate
                        : activeYear?.finalDate
                    )}
                    onChange={(newValue) =>
                      newValue && handleInputChange("finalDate", newValue)
                    }
                    disabled={
                      !(isEditing || isCreating) ||
                      (isEditing && isDatePassed(activeYear?.finalDate || ""))
                    }
                    format="MM/DD/YYYY"
                    minDate={today}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        variant: "outlined",
                        placeholder: "mm / dd / yyyy",
                        size: "small",
                        sx: {
                          bgcolor: "white",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "secondary.main",
                            },
                          },
                        },
                        required: true,
                        error: !!validationErrors.finalDate,
                        helperText: validationErrors.finalDate,
                      },
                    }}
                  />
                </Grid>
              </Grid>

              {(isEditing || isCreating) && (
                <Box
                  sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}
                >
                  <Stack direction="row" spacing={2}>
                    <Button
                      variant="outlined"
                      sx={{
                        background: theme.palette.grey[600],
                        color: "#fff",
                      }}
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                    <Button
                      disabled={loading}
                      variant="contained"
                      color="secondary"
                      onClick={handleSave}
                    >
                      {loading
                        ? "Saving..."
                        : isCreating
                        ? "Create"
                        : "Save Changes"}
                    </Button>
                  </Stack>
                </Box>
              )}
            </Box>
          )}
        </DashboardPaperCard>

        {/* History Section */}
        <DashboardPaperCard sx={{ p: { xs: 2, sm: 4 } }}>
          <Typography
            variant={isMobile ? "h6" : "h5"}
            fontWeight="bold"
            sx={{
              display: "flex",
              alignItems: "center",
              fontFamily: theme.typography.fontFamily[1],
            }}
          >
            <History sx={{ mr: 1, fontSize: { xs: "1.1rem", sm: "1.5rem" } }} />{" "}
            Academic Term History
          </Typography>

          <Divider sx={{ mt: 1, mb: 3 }} />

          {historyYears.length === 0 ? (
            <Box sx={{ py: 2, textAlign: "center" }}>
              <Typography variant="body1" color="text.primary">
                No historical academic terms found.
              </Typography>
            </Box>
          ) : (
            <>
              {/* Desktop view - Regular table */}
              <Box sx={{ display: { xs: "none", md: "block" } }}>
                <TableContainer>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <CustomTableCell>
                          <Typography variant="subtitle2">
                            Academic Term
                          </Typography>
                        </CustomTableCell>
                        <CustomTableCell>
                          <Typography variant="subtitle2">
                            Start Date
                          </Typography>
                        </CustomTableCell>
                        <CustomTableCell>
                          <Typography variant="subtitle2">
                            Closure Date
                          </Typography>
                        </CustomTableCell>
                        <CustomTableCell>
                          <Typography variant="subtitle2">
                            Final Closure Date
                          </Typography>
                        </CustomTableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {historyYears.map((year) => (
                        <TableRow key={year.id} hover>
                          <BodyTableCell align="center">
                            <Typography variant="body2" fontWeight="medium">
                              {year.academicYear}
                            </Typography>
                          </BodyTableCell>
                          <BodyTableCell align="center">
                            <Typography
                              variant="body2"
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <CalendarMonth
                                fontSize="small"
                                sx={{
                                  mr: 1,
                                  color: theme.palette.secondary.main,
                                }}
                              />
                              {formatDate(year.startDate)}
                            </Typography>
                          </BodyTableCell>
                          <BodyTableCell align="center">
                            <Typography
                              variant="body2"
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <CalendarMonth
                                fontSize="small"
                                sx={{
                                  mr: 1,
                                  color: theme.palette.secondary.main,
                                }}
                              />
                              {formatDate(year.closureDate)}
                            </Typography>
                          </BodyTableCell>
                          <BodyTableCell align="center">
                            <Typography
                              variant="body2"
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <CalendarMonth
                                fontSize="small"
                                sx={{
                                  mr: 1,
                                  color: theme.palette.secondary.main,
                                }}
                              />
                              {formatDate(year.finalDate)}
                            </Typography>
                          </BodyTableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>

              {/* Mobile view - Card-based layout */}
              <Box
                sx={{
                  display: { xs: "flex", md: "none" },
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                {historyYears.map((year) => (
                  <Box
                    key={year.id}
                    sx={{
                      m: 2,
                      p: 2,
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 2,
                    }}
                  >
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      gutterBottom
                    >
                      {year.academicYear}
                    </Typography>

                    <Grid container spacing={1} sx={{ mt: 1 }}>
                      <Grid item xs={6}>
                        <Typography
                          variant="caption"
                          color="primary.dark"
                          fontWeight="medium"
                        >
                          Start Date
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            mt: 0.5,
                          }}
                        >
                          <CalendarMonth
                            fontSize="small"
                            sx={{
                              mr: 0.5,
                              fontSize: "0.9rem",
                              color: theme.palette.secondary.main,
                            }}
                          />
                          {formatDate(year.startDate)}
                        </Typography>
                      </Grid>

                      <Grid item xs={6}>
                        <Typography
                          variant="caption"
                          color="primary.dark"
                          fontWeight="medium"
                        >
                          Closure Date
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            mt: 0.5,
                          }}
                        >
                          <CalendarMonth
                            fontSize="small"
                            sx={{
                              mr: 0.5,
                              fontSize: "0.9rem",
                              color: theme.palette.secondary.main,
                            }}
                          />
                          {formatDate(year.closureDate)}
                        </Typography>
                      </Grid>

                      <Grid item xs={12} sx={{ mt: 1 }}>
                        <Typography
                          variant="caption"
                          color="primary.dark"
                          fontWeight="medium"
                        >
                          Final Closure Date
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            mt: 0.5,
                          }}
                        >
                          <CalendarMonth
                            fontSize="small"
                            sx={{
                              mr: 0.5,
                              fontSize: "0.9rem",
                              color: theme.palette.secondary.main,
                            }}
                          />
                          {formatDate(year.finalDate)}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Box>
                ))}
              </Box>
            </>
          )}
        </DashboardPaperCard>
      </Box>
    </LocalizationProvider>
  );
};

export default Planning;
