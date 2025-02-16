import React, { useState } from "react";
import theme from "../theme/theme";
import { ThemeProvider } from "@mui/material/styles";
import CancelIcon from '@mui/icons-material/Cancel';
import IconButton from '@mui/material/IconButton';
import {
  Box,
  Typography,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Checkbox,
  OutlinedInput,
  InputLabel,
  MenuItem,
  FormControl,
  Select,
  Chip,
} from "@mui/material";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const categories = ["Technology", "Environment", "Health", "Education"];

const IdeaSubmissionForm: React.FC = () => {
  const [title, setTitle] = useState("");
  const [idea, setIdea] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [anonymous, setAnonymous] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files);
      setFiles((prevFiles) => [...prevFiles, ...newFiles]);
    }
  };

  const handleFileRemove = (index: number) => {
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!acceptedTerms) {
      //  show an alert or error message
      return;
    }
    console.log({ title, idea, selectedCategories, anonymous, files }); // Sent data to server
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          backgroundColor: "#fff",
          p: 3,
          borderRadius: 1,
        }}
      >
        {/* Section Title */}
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", mb: 2 }}
        >
          Idea Submission
        </Typography>

        {/* Title Field */}
        <TextField
          label="Title"
          fullWidth
          variant="outlined"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          sx={{ mb: 3 }}
        />

        {/* Idea Field */}
        <TextField
          label="Idea"
          fullWidth
          multiline
          rows={4}
          variant="outlined"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          sx={{ mb: 3 }}
        />

        {/* Category Selection */}
        <Typography sx={{ fontWeight: "bold", mb: 1 }}>Select Category</Typography>
        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel>Category</InputLabel>
          <Select
            multiple
            value={selectedCategories}
            onChange={(e) => {
              const { value } = e.target;
              setSelectedCategories(
                typeof value === "string" ? value.split(",") : value
              );
            }}
            input={<OutlinedInput label="Category" />}
            renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {(selected as string[]).map((value) => (
                  <Chip
                    key={value}
                    label={value}
                    sx={{
                      backgroundColor: theme.palette?.background?.default,
                      color: theme.palette?.text?.secondary,
                    }}
                  />
                ))}
              </Box>
            )}
            MenuProps={MenuProps}
          >
            {categories.map((category) => (
              <MenuItem
                key={category}
                value={category}
                sx={{
                  // Default state
                  color: theme.palette?.text?.secondary,
                  // Selected state
                  '&.Mui-selected': {
                    backgroundColor: theme.palette?.background?.default,
                  },
                }}
              >
                {category}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* File Upload */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <Button
            variant="contained"
            component="label"
            sx={{
              backgroundColor: theme.palette?.background?.default,
              color: "#000",
              borderRadius: 20,
              textTransform: "none",
              boxShadow: "0px 3px 5px rgba(0, 0, 0, 0.2)",
              "&:hover": {
                backgroundColor: theme.palette?.background?.default,
                opacity: 0.9,
                boxShadow: "0px 5px 10px rgba(0, 0, 0, 0.25)",
              },
            }}
          >
            Upload a File
            <input type="file" multiple hidden onChange={handleFileChange} />
          </Button>
          {/* Display all files */}
          {files.map((file, index) => (
            <Box key={index} sx={{ display: "flex", alignItems: "center", ml: 2 }}>
              <Typography>{file.name}</Typography>
              <IconButton onClick={() => handleFileRemove(index)} size="small" sx={{ ml: 1 }}>
                <CancelIcon fontSize="small" />
              </IconButton>
            </Box>
          ))}
        </Box>

        {/* Divider */}
        <Box sx={{ borderBottom: "1px solid #ccc", mb: 3 }} />

        {/* Submit as Anonymous */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography sx={{ fontWeight: "bold" }}>Submit as Anonymous</Typography>
          <Switch
            checked={anonymous}
            onChange={() => setAnonymous(!anonymous)}
            color="success"
          />
        </Box>

        {/* Terms and Conditions */}
        <FormControlLabel
          control={
            <Checkbox
              checked={acceptedTerms}
              onChange={() => setAcceptedTerms(!acceptedTerms)}
            />
          }
          label={
            <Typography>
              I accept the{" "}
              <Typography
                component="a"
                href="#"  // Add terms and conditions link
                sx={{ color: "#457B9D", textDecoration: "none" }}
              >
                Terms and Conditions
              </Typography>
            </Typography>
          }
          sx={{ mb: 3 }}
        />

        {/* Action Buttons */}
        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundColor: "#333",
              color: "#fff",
              borderRadius: 20,
              width: 200,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#333",
                opacity: 0.9,
              },
            }}
            disabled={!acceptedTerms}
          >
            Submit
          </Button>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#d32f2f",
              color: "#fff",
              borderRadius: 20,
              width: 200,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#d32f2f",
                opacity: 0.9,
              },
            }}
          >
            Cancel
          </Button>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default IdeaSubmissionForm;
