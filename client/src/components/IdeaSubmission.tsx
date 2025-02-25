import React, { useState } from "react";
import theme from "../theme/theme";
import CancelIcon from "@mui/icons-material/Cancel";
import IconButton from "@mui/material/IconButton";
import AttachFileIcon from "@mui/icons-material/AttachFile";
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
    console.log({ title, idea, selectedCategories, anonymous, files });
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        backgroundColor: "#fff",
        p: 3,
        borderRadius: 1,
      }}
    >
      <TextField
        placeholder="Enter your idea title"
        fullWidth
        color="secondary"
        hiddenLabel
        variant="outlined"
        value={title}
        autoFocus
        onChange={(e) => setTitle(e.target.value)}
        sx={{ mb: 3 }}
        size="small"
      />

      <TextField
        placeholder="Say something about your idea..."
        fullWidth
        multiline
        rows={4}
        maxRows={8}
        variant="outlined"
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        sx={{ mb: 3 }}
        color="secondary"
        size="small"
      />

      {/* Category Selection */}
      <Typography sx={{ fontWeight: "bold", mb: 1 }}>
        Select Category
      </Typography>
      <FormControl fullWidth sx={{ mb: 3 }}>
        <Select
          size="small"
          color="secondary"
          multiple
          hiddenLabel
          value={selectedCategories}
          onChange={(e) => {
            const { value } = e.target;
            setSelectedCategories(
              typeof value === "string" ? value.split(",") : value
            );
          }}
          input={<OutlinedInput />}
          renderValue={(selected) => (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {(selected as string[]).map((value) => (
                <Chip key={value} label={value} color="success" />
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
                // Selected state
                "&.Mui-selected": {
                  backgroundColor: theme.palette?.secondary?.light,
                  color: theme.palette?.text?.secondary,
                  "&:hover": {
                    color: theme.palette?.text?.secondary,
                    backgroundColor: theme.palette?.secondary?.light,
                  },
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
          startIcon={<AttachFileIcon />}
          sx={{
            backgroundColor: "#a1a1a1",
            color: "#fff",
            textTransform: "none",
            "&:hover": {
              backgroundColor: theme.palette.secondary.light,
            },
          }}
        >
          Attach File
          <input type="file" multiple hidden onChange={handleFileChange} />
        </Button>
        {/* Display all files */}
        {files.map((file, index) => (
          <Box
            key={index}
            sx={{ display: "flex", alignItems: "center", ml: 2 }}
          >
            <Typography>{file.name}</Typography>
            <IconButton
              onClick={() => handleFileRemove(index)}
              size="small"
              sx={{ ml: 1 }}
            >
              <CancelIcon fontSize="small" />
            </IconButton>
          </Box>
        ))}
      </Box>

      {/* Divider */}
      <Box sx={{ borderBottom: "1px solid #ccc", mb: 1 }} />

      {/* Submit as Anonymous */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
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
            sx={{
              color: theme.palette?.secondary.main,
            }}
            color="success"
            checked={acceptedTerms}
            onChange={() => setAcceptedTerms(!acceptedTerms)}
          />
        }
        label={
          <Typography>
            I accept the{" "}
            <Typography
              component="a"
              href="/terms"
              sx={{ color: "#457B9D", textDecoration: "none" }}
            >
              Terms and Conditions
            </Typography>
          </Typography>
        }
      />
    </Box>
  );
};

export default IdeaSubmissionForm;
