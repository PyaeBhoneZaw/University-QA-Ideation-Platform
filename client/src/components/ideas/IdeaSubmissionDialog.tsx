import React from "react";

import CancelIcon from "@mui/icons-material/Cancel";
import IconButton from "@mui/material/IconButton";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import {
  Box,
  Typography,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Switch,
  FormControlLabel,
  Checkbox,
  OutlinedInput,
  MenuItem,
  FormControl,
  Select,
  Chip,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { useMyIdea } from "../../hooks/ideas/useMyIdea";
import { DisplayIdea } from "../../types/idea";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { useCategoryStore } from "../../stores/useCategoriesStore";
import TermsDialog from "../terms/TermsDialog";
import { useCategory } from "../../hooks/categories/useCategory";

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

interface IdeaSubmissionDialogProps {
  showDialog: boolean;
  onClose: () => void;
  editIdea: DisplayIdea | null;
}

const IdeaSubmissionDialog: React.FC<IdeaSubmissionDialogProps> = ({
  showDialog,
  onClose,
  editIdea,
}) => {
  const theme = useTheme();
  const {
    idea,
    handleIdeaChange,
    handleSelectChange,
    handleFileChange,
    handleFileRemove,
    submitNewIdea,
    editNewIdea,
  } = useMyIdea();

  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const [showTermsDialog, setShowTermsDialog] = React.useState<boolean>(false);
  const { setIdea, clearIdea } = useIdeaStore();
  const { categories } = useCategoryStore();
  const { fetchCategories } = useCategory();

  React.useEffect(() => {
    fetchCategories();
  }, []);

  const handleCloseDialog = () => {
    clearIdea();
    onClose();
  };

  const handleOpenDialog = () => {
    setShowTermsDialog(true);
  };

  const handleTermsCloseDialog = () => {
    setShowTermsDialog(false);
  };

  return (
    <Dialog
      fullScreen={fullScreen}
      open={showDialog}
      onClose={handleCloseDialog}
      slotProps={{
        paper: {
          component: "form",
          onSubmit: async (e: React.FormEvent<HTMLFormElement>) => {
            if (editIdea) {
              await editNewIdea(e, idea, handleCloseDialog);
            } else {
              await submitNewIdea(e, handleCloseDialog);
            }
          },
        },
      }}
    >
      <DialogTitle
        bgcolor={theme.palette?.secondary.main}
        color={theme.palette?.text.secondary}
      >
        {editIdea ? "Edit Idea" : "New Idea Submission"}
      </DialogTitle>
      <DialogContent dividers>
        <Box
          sx={{
            backgroundColor: "#fff",
            p: 3,
            borderRadius: 1,
          }}
        >
          <TextField
            autoFocus={!fullScreen}
            placeholder="Enter your idea title"
            fullWidth
            color="secondary"
            hiddenLabel
            variant="outlined"
            name="title"
            value={idea.title}
            onChange={handleIdeaChange}
            sx={{ mb: 3 }}
            size="small"
            required
          />

          <TextField
            autoFocus
            placeholder="Say something about your idea..."
            fullWidth
            multiline
            rows={12}
            maxRows={15}
            variant="outlined"
            name="description"
            value={idea.description}
            onChange={handleIdeaChange}
            sx={{ mb: 3 }}
            color="secondary"
            size="small"
            required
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
              value={
                idea.categoryIds?.filter((id): id is number => id !== null) ??
                []
              }
              required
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
                <MenuItem
                  key={category.id}
                  value={category.id}
                  sx={{
                    color: theme.palette?.text?.primary,
                    // Selected state
                    "&.Mui-selected": {
                      backgroundColor: theme.palette?.success?.main,
                      color: theme.palette?.common?.white,
                      "&:hover": {
                        backgroundColor: theme.palette?.success?.dark,
                      },
                    },
                  }}
                >
                  {category.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* File Upload */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { sm: 0, md: 2 },
              mb: 3,
              flexWrap: "wrap",
            }}
          >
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
              <Box display="flex" alignItems="center" ml={{ xs: 0, sm: 1 }}>
                <Typography>{idea.rawFile?.name}</Typography>
                <IconButton
                  onClick={handleFileRemove}
                  size="small"
                  sx={{ ml: 1 }}
                >
                  <CancelIcon fontSize="small" />
                </IconButton>
              </Box>
            )}
            {idea.attachedFile && !idea.rawFile && (
              <Box display="flex" alignItems="center" ml={{ xs: 0, sm: 1 }}>
                <Typography>
                  <a
                    href={idea.attachedFile}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {idea.attachedFile.split("/").pop()}
                  </a>
                </Typography>
                <IconButton
                  onClick={() =>
                    setIdea({
                      ...idea,
                      attachedFile: "",
                    })
                  }
                  size="small"
                  sx={{ ml: 1 }}
                >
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
            <Typography sx={{ fontWeight: "bold" }}>
              Submit as Anonymous
            </Typography>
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
                  href="#"
                  sx={{ color: "#457B9D", textDecoration: "none" }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleOpenDialog();
                  }}
                >
                  Terms and Conditions
                </Typography>
              </Typography>
            }
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button
          autoFocus
          type="submit"
          sx={{
            background: theme.palette?.secondary.main,
            color: theme.palette?.text.secondary,
            //disabled text color
            "&:disabled": {
              background: "#ccc",
            },
          }}
          disabled={idea?.submitLoading}
        >
          {idea?.submitLoading ? "Saving..." : editIdea ? "Update" : "Submit"}
        </Button>
        <Button
          sx={{
            background: "#a1a1a1",
            color: "#fff",
            "&:hover": { backgroundColor: "#777" },
          }}
          onClick={handleCloseDialog}
        >
          Cancel
        </Button>
      </DialogActions>
      <TermsDialog open={showTermsDialog} onClose={handleTermsCloseDialog} />
    </Dialog>
  );
};

export default IdeaSubmissionDialog;
