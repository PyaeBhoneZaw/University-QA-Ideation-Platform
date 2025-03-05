import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  TextField,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import React from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { CustomDatePicker } from "../../styles/customStyles";

const Planning = () => {
  const [terms, setTerms] = React.useState([
    { id: 1, name: "Term 1", start: "2025 May", end: "2025 Sept" },
    { id: 2, name: "Term 2", start: "2025 Oct", end: "2026 Feb" },
  ]);

  const [closureDate, setClosureDate] = React.useState(null);
  const [finalClosureDate, setFinalClosureDate] = React.useState(null);

  function handleEdit(id: number): void {
    throw new Error("Function not implemented.");
  }

  React.useEffect(() => {
    console.log("Planning Component Mounted!");
  }, []);

  return (
    <Box
      display="flex"
      flexWrap="wrap"
      gap={2}
      alignItems="center"
      flexDirection={{ xs: "column-reverse", md: "row" }}
    >
      <Box id="term-setup" flex={{ xs: "1 1 100%", md: "3 1 0" }} width="100%">
        <Card>
          <CardContent sx={{ padding: 0 }}>
            <Box
              bgcolor="secondary.dark"
              color="text.secondary"
              p={1}
              boxShadow={2}
            >
              <Typography variant="h5" fontWeight="bold" p={1}>
                Closure Date Set Up
              </Typography>
            </Box>
            <Divider />
            <Box component="form" mt={2} p={2}>
              <label htmlFor="term">Academic Year (Term) *</label>
              <TextField
                id="term"
                fullWidth
                variant="outlined"
                size="small"
                margin="normal"
                placeholder="2025-2026(Spring)"
                color="secondary"
              />
              <Box
                display={{ xs: "block", md: "flex" }}
                gap={2}
                alignItems="center"
              >
                {/* Use MUI Date Time Picker InBound/Outbound */}

                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <Box
                    display="flex"
                    flexDirection={{
                      xs: "column",
                      md: "row",
                    }}
                    gap={2}
                    mt={2}
                    width="100%"
                  >
                    <Box display="flex" flexDirection="column" width="100%">
                      <label htmlFor="closureDate">Closure Date *</label>
                      <CustomDatePicker value={closureDate} />
                    </Box>
                    <Box display="flex" flexDirection="column" width="100%">
                      <label htmlFor="final-closure-date">
                        Final Closure Date *
                      </label>
                      <CustomDatePicker value={finalClosureDate} />
                    </Box>
                  </Box>
                </LocalizationProvider>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
      <Divider
        orientation="vertical"
        flexItem
        sx={{ display: { xs: "none", md: "block" } }}
      />
      <Box
        id="terms-display"
        flex={{ xs: "1 1 100%", md: "2 1 0" }}
        width="100%"
      >
        <Card sx={{ p: 2 }}>
          <CardContent>
            <Typography variant="body1" mb={2}>
              Academic Year Terms
            </Typography>
            <Divider />
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default Planning;
