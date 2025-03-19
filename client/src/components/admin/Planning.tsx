"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CardActions,
  Grid,
  Chip,
  useMediaQuery,
  Container,
  Skeleton,
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import theme from "../../theme/theme";
import { Add as AddIcon, Edit as EditIcon } from "@mui/icons-material";
import ClosureDatesDialog from "../utils/ClosureDatesDialog";
import useAcademicYears from "../../hooks/academic-years/useAcademicYears";
import { AcademicTerm, AcademicTermRequest } from "../../types/academic-term";

const Planning: React.FC = () => {
  const { terms, loading, refreshAcademicYears, createAcademicYear, updateAcademicYear } = useAcademicYears();
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [editingTerm, setEditingTerm] = useState<AcademicTerm | null>(null);
  const isSmallScreen = useMediaQuery("sm");

  useEffect(() => {
    refreshAcademicYears();
  }, []);

  const handleOpenDialog = (term: AcademicTerm | null = null): void => {
    setEditingTerm(term);
    setOpenDialog(true);
  };

  const handleCloseDialog = (): void => {
    setOpenDialog(false);
    setEditingTerm(null);
  };

  const handleSaveTerm = async (termData: AcademicTermRequest): Promise<void> => {
    if (editingTerm && termData.id) {
      await updateAcademicYear(termData.id, { closureDate: termData.closureDate });
    } else {
      await createAcademicYear(termData);
    }
  };
  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getDaysRemaining = (date: Date): number => {
    const today = new Date();
    const targetDate = new Date(date);
    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 4,
            }}
          >
            <Typography variant="h4" color="text.primary" fontWeight="bold">
              Academic Planning
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
              sx={{ borderRadius: 4, backgroundColor: "#333", color: "#FFF" }}
            >
              New Term
            </Button>
          </Box>

          {loading ? (
            <Grid container spacing={3}>
              {Array.from({ length: 6 }).map((_, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 3 }} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Grid container spacing={3}>
              {terms.map((term) => (
                <Grid item xs={12} sm={6} md={4} key={term.id}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      boxShadow: 3,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 4,
                        }}
                      >
                        <Typography
                          variant="h6"
                          fontWeight="bold"
                          color="text.primary"
                        >
                          {term.academicYear}
                        </Typography>
                        {getDaysRemaining(term.finalDate) > 0 && (
                          <Chip
                            label="Active"
                            color="primary"
                            size="small"
                            sx={{ borderRadius: 2 }}
                          />
                        )}
                      </Box>

                      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", paddingBottom: 2 }}>
                          <Typography variant="body2" color="text.primary" fontWeight="medium">
                            Start Date :
                          </Typography>
                          <Typography variant="body2" color="text.primary">
                            {formatDate(term.startDate)}
                          </Typography>
                        </Box>

                        <Box sx={{ display: "flex", justifyContent: "space-between", paddingBottom: 2 }}>
                          <Typography variant="body2" color="text.primary" fontWeight="medium">
                            Closure Date :
                          </Typography>
                          <Typography variant="body2" color="text.primary">
                            {formatDate(term.closureDate)}
                          </Typography>
                        </Box>

                        <Box sx={{ display: "flex", justifyContent: "space-between", paddingBottom: 2 }}>
                          <Typography variant="body2" color="text.primary" fontWeight="medium">
                            Final Closure Date :
                          </Typography>
                          <Typography variant="body2" color="text.primary">
                            {formatDate(term.finalDate)}
                          </Typography>
                        </Box>
                      </Box>

                      {/* term ended or show remaining days */}
                      <Box
                        sx={{
                          mt: 2,
                          p: 1,
                          bgcolor: "rgba(0,0,0,0.04)",
                          borderRadius: 2,
                        }}
                      >
                        <Typography variant="body2" color="text.primary">
                          {getDaysRemaining(term.finalDate) > 0
                            ? `Term ends in ${getDaysRemaining(term.finalDate)} days`
                            : "Term has ended"}
                        </Typography>
                      </Box>

                    </CardContent>

                    {getDaysRemaining(term.closureDate) > 0 && (
                      <CardActions sx={{ justifyContent: "flex-end", p: 2 }}>
                        <Button
                          variant="contained" 
                          size="small"
                          sx={{backgroundColor: "secondary" , color:"primary" , borderRadius: 4,}}
                          startIcon={<EditIcon />}
                          onClick={() => handleOpenDialog(term)}
                        >
                          {isSmallScreen ? "Edit" : "Edit Closure Date"}
                        </Button>
                      </CardActions>
                    )}

                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>

        <ClosureDatesDialog
          open={openDialog}
          onClose={handleCloseDialog}
          onSave={handleSaveTerm}
          term={editingTerm || undefined}
        />
      </Container>
    </ThemeProvider>
  );
};

export default Planning;
