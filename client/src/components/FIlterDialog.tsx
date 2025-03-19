import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  Select,
  MenuItem,
  Chip,
  Box,
} from "@mui/material";
import theme from "../theme/theme";
import { useCategoryStore } from "../stores/useCategoriesStore";

interface FilterDialogProps {
  open: boolean;
  onClose: () => void;
  onApply: (selectedCategories: number[]) => void;
  preselectedCategories: number[];
}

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

export const FilterDialog = ({
  open,
  onClose,
  onApply,
  preselectedCategories,
}: FilterDialogProps) => {
  const [selected, setSelected] = React.useState<number[]>(preselectedCategories);

  React.useEffect(() => {
    setSelected(preselectedCategories);
  }, [open, preselectedCategories]);

  const { categories } = useCategoryStore();

  const handleChange = (event: any) => {
    console.log(event.target.value);
    setSelected(event.target.value);
  };

  const handleApply = () => {
    onApply(selected);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Filter by Categories</DialogTitle>
      <DialogContent>
        <FormControl fullWidth margin="dense">
          <Select
            labelId="category-multiple-chip-label"
            id="category-multiple-chip"
            multiple
            value={selected}
            color="secondary"
            onChange={handleChange}
            renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {(selected as number[]).map((value) => {
                  const category = categories.find((cat) => cat.id === value);
                  return category ? (
                    <Chip
                      key={value}
                      label={category.name}
                      sx={{
                        backgroundColor: theme.palette.info.main,
                        color: theme.palette.common.white,
                      }}
                    />
                  ) : null;
                })}
              </Box>
            )}
            MenuProps={MenuProps}
          >
            {categories.map(
              (category) =>
                category.id !== null && (
                  <MenuItem
                    key={category.id}
                    value={category.id}
                    sx={{
                      color: theme.palette.text.primary,
                      "&.Mui-selected": {
                        backgroundColor: theme.palette.info.main,
                        color: theme.palette.common.white,
                        "&:hover": {
                          backgroundColor: theme.palette.info.main,
                        },
                      },
                    }}
                  >
                    {category.name}
                  </MenuItem>
                )
            )}
          </Select>
        </FormControl>
      </DialogContent>
      <DialogActions sx={{ justifyContent: "flex-end", padding: 2 }}>
        <Button onClick={onClose} color="secondary" sx={{ marginRight: 1 }}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleApply}
          sx={{ backgroundColor: "secondary.dark", color: "common.white" }}
        >
          Filter
        </Button>
      </DialogActions>
    </Dialog>
  );
};