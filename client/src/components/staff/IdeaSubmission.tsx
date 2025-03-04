import React, { useState } from "react";
import theme from "../../theme/theme";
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
import { useIdeas } from "../../hooks/ideas/useIdeas";
import { useMyIdea } from "../../hooks/ideas/useMyIdea";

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

const IdeaSubmissionForm = () => {
  const {
    categories,
    idea,
    handleIdeaChange,
    handleSelectChange,
    handleFileChange,
    handleFileRemove,
  } = useMyIdea();

  return (
    <Box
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
        name="title"
        value={idea.title}
        autoFocus
        onChange={handleIdeaChange}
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
        name="description"
        value={idea.description}
        onChange={handleIdeaChange}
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
          name="categoryIds"
          size="small"
          color="secondary"
          multiple
          hiddenLabel
          value={idea.categoryIds ?? []}
          onChange={handleSelectChange}
          input={<OutlinedInput />}
          renderValue={(selected) => (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {(selected as number[]).map((id) => {
                const category = categories.find((cat) => cat.id === id);
                return (
                  <Chip
                    key={id}
                    label={category?.name || "Unknown"}
                    color="success"
                  />
                );
              })}
            </Box>
          )}
          MenuProps={MenuProps}
        >
          {categories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
              {category.name}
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

        {idea.rawFile && (
          <Box sx={{ display: "flex", alignItems: "center", ml: 2 }}>
            <Typography>{idea.rawFile?.name}</Typography>
            <IconButton onClick={handleFileRemove} size="small" sx={{ ml: 1 }}>
              <CancelIcon fontSize="small" />
            </IconButton>
          </Box>
        )}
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
          checked={idea.isAnonymous}
          onChange={handleIdeaChange}
          color="success"
          name="isAnonymous"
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
            checked={idea.termsChecked}
            onChange={handleIdeaChange}
            name="termsChecked"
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
