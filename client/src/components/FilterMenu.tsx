import React, { useState, useRef } from "react";
import {
  Box,
  Button,
  Popper,
  ClickAwayListener,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Typography,
  Paper,
  Chip,
  alpha,
  useTheme,
  IconButton,
  Badge,
  useMediaQuery,
} from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import { useDepartmentStore } from "../stores/useDepartmentsStore";
import { useCategoryStore } from "../stores/useCategoriesStore";
import { FilterAltOffOutlined, FilterAltOutlined } from "@mui/icons-material";
import { Filters } from "../pages/staff/StaffDashBoard";

interface FilterMenuProps {
  onCategoryApply: (selectedCategories: string) => void;
  onDepartmentApply: (departmentId: number) => void;
  preselectedCategories: string | [];
  preslectedDepartment: number;
  filters: Filters;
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

export const FilterMenu = ({
  onCategoryApply,
  onDepartmentApply,
  preselectedCategories,
  preslectedDepartment,
  filters,
}: FilterMenuProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedDepartment, setSelectedDepartment] = useState<null | number>(
    null
  );
  const [selectedCategories, setSelectedCategories] = React.useState<number[]>(
    preselectedCategories
  );

  const selectOpenRef = useRef(false);
  const { departments } = useDepartmentStore();
  const { categories } = useCategoryStore();
  const theme = useTheme();
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleClose = () => {
    if (!selectOpenRef.current) {
      setAnchorEl(null);
    }
  };

  const handleDepartmentChange = (event: any) => {
    const value = Number(event.target.value);
    console.log("Type of:", typeof value);
    setSelectedDepartment(value);
  };

  const handleCategoryChange = (event: any) => {
    //console.log(event.target.value);
    setSelectedCategories(event.target.value);
  };

  const handleApply = () => {
    handleClose();
    onCategoryApply(selectedCategories);
    onDepartmentApply(selectedDepartment);
  };

  const clearFilters = () => {
    setSelectedCategories(preselectedCategories);
    setSelectedDepartment(preslectedDepartment);
  };

  React.useEffect(() => {
    setSelectedCategories(preselectedCategories);
    setSelectedDepartment(preslectedDepartment);
  }, [open, preselectedCategories, preslectedDepartment]);

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box>
      <IconButton onClick={handleClick} size="small">
        <FilterAltOutlined color="secondary" />
      </IconButton>
      <Popper open={open} anchorEl={anchorEl} placement={"bottom-start"}>
        <ClickAwayListener onClickAway={handleClose}>
          <Paper
            sx={{
              p: 2,
              bgcolor: "background.paper",
              boxShadow: 3,
              width: isMobile ? 260 : 350,
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <Typography variant="subtitle1" mb={2}>
              Filter Options
            </Typography>

            <FormControl
              fullWidth
              margin="normal"
              color="secondary"
              size="small"
            >
              <InputLabel id="department-label" color="secondary">
                Department
              </InputLabel>
              <Select
                labelId="department-label"
                value={selectedDepartment}
                label="Department"
                onChange={handleDepartmentChange}
                onOpen={() => (selectOpenRef.current = true)}
                onClose={() => (selectOpenRef.current = false)}
                color="secondary"
              >
                {departments?.map((dept) => (
                  <MenuItem
                    key={dept.id}
                    value={dept.id}
                    sx={
                      {
                        // fontSize: isMobile ? 12 : "auto",
                      }
                    }
                  >
                    {dept.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl
              fullWidth
              margin="dense"
              color="secondary"
              size="small"
            >
              <InputLabel id="category-multiple-chip-label" color="secondary">
                Categories
              </InputLabel>
              <Select
                labelId="category-multiple-chip-label"
                id="category-multiple-chip"
                multiple
                label="Categories"
                value={selectedCategories}
                color="secondary"
                onChange={handleCategoryChange}
                onOpen={() => (selectOpenRef.current = true)}
                onClose={() => (selectOpenRef.current = false)}
                renderValue={(selected) => {
                  console.log(typeof selected);
                  return (
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 0.5,
                        maxHeight: 100,
                        overflowY: "auto",
                      }}
                    >
                      {selected.map((value) => {
                        const category = categories.find(
                          (cat) => cat.id === value
                        );
                        return category ? (
                          <Chip
                            key={value}
                            label={category.name}
                            sx={{
                              backgroundColor: alpha(
                                theme.palette.info.main,
                                0.2
                              ),
                              color: theme.palette.info.main,
                            }}
                          />
                        ) : null;
                      })}
                    </Box>
                  );
                }}
                MenuProps={MenuProps}
              >
                {categories.map(
                  (category) =>
                    category.id !== null && (
                      <MenuItem
                        key={category.id}
                        value={category.id}
                        sx={{
                          fontSize: isMobile ? 14 : "auto",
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

            <Box
              my={2}
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Button variant="outlined" onClick={clearFilters} color="error">
                Clear
              </Button>
              <Button
                variant="contained"
                onClick={handleApply}
                color="secondary"
              >
                Apply
              </Button>
            </Box>
          </Paper>
        </ClickAwayListener>
      </Popper>
    </Box>
  );
};
