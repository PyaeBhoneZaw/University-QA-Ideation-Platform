import { useEffect, useState } from "react";
import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  useTheme,
} from "@mui/material";
import { CustomCategoryDialog, CustomTextField } from "../styles/customStyles";
import useCategories from "../hooks/useCategories";
import { Category } from "../types/category";
import { useCategory } from "../hooks/categories/useCategory";
import { useCategoryStore } from "../stores/useCategoriesStore";
import React from "react";

interface CategoryDialogProps {
  mode: "add" | "edit";
  categoryData?: Category | null;
  open: boolean;
  onClose: () => void;
  onSave: () => void;
}

const CategoryDialog = ({
  mode,
  categoryData,
  open,
  onClose,
  onSave,
}: CategoryDialogProps) => {
  const { createCategory, editCategory } = useCategory();
  const { category, setCategory, categoryLoading } = useCategoryStore();
  const theme = useTheme();

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    console.log(category);
    e.preventDefault();
    if (!category?.name?.trim()) {
      return;
    }

    if (mode === "add") {
      await createCategory(category.name, onClose);
    } else if (mode === "edit" && categoryData) {
      if (category && category.id !== null) {
        await editCategory(category.id, category, onClose);
      }
    }
    onSave();
  };

  return (
    <CustomCategoryDialog
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          component: "form",
          onSubmit: async (e: React.FormEvent<HTMLFormElement>) => {
            await handleSave(e);
          },
        },
      }}
    >
      <DialogTitle
        fontFamily={theme.typography.fontFamily[1]}
        sx={{
          fontWeight: "bold",
          color: "secondary.main",
        }}
      >
        {mode === "add" ? "Add New Category" : "Edit Category"}
      </DialogTitle>
      <DialogContent dividers>
        <Box display="flex" justifyContent="center" alignItems="center" gap={2}>
          <CustomTextField
            required
            color="secondary"
            margin="dense"
            fullWidth
            hiddenLabel
            variant="outlined"
            size="small"
            name="name"
            value={category?.name}
            onChange={(e) => {
              const { value } = e.target;
              setCategory({
                name: value,
              });
            }}
            // error={error}
            // helperText={error ? "Category name cannot be empty" : ""}
            placeholder="Category Name..."
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button
          type="submit"
          sx={{
            borderRadius: 2,
          }}
          color="secondary"
          variant="contained"
          disabled={categoryLoading}
        >
          {categoryLoading ? "Saving..." : "Save"}
        </Button>
        <Button
          sx={{
            borderRadius: 2,
            backgroundColor: "#A1A1A1",
            color: "#FFFFFF",
            "&:hover": { backgroundColor: "#777" },
          }}
          onClick={onClose}
          color="secondary"
        >
          Cancel
        </Button>
      </DialogActions>
    </CustomCategoryDialog>
  );
};

export default CategoryDialog;
