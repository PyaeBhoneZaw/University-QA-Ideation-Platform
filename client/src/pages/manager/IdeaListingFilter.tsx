import React, { useState } from "react";
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
  Button,
  Stack,
  useTheme,
  useMediaQuery,
  IconButton,
  Tooltip,
  SelectChangeEvent,
  CircularProgress,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import SortIcon from "@mui/icons-material/Sort";
import DownloadIcon from "@mui/icons-material/Download";
import { Category } from "../../types/category";
import { Department } from "../../types/department";

interface IdeaListingFilterProps {
  departments: Department[];
  categories: Category[];
  onFilterChange: (filters: FilterState) => void;
  onDownload: () => void;
  downloadLoading: boolean;
}

export interface FilterState {
  categoryIds?: string;
  departmentId?: number;
  orderStrategy?: "mostComments" | "mostRecent" | "popular" | "mostViewed";
  searchQuery?: string;
}

const IdeaListingFilter: React.FC<IdeaListingFilterProps> = ({
  departments,
  categories,
  onFilterChange,
  onDownload,
  downloadLoading,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [filters, setFilters] = React.useState<FilterState>({});

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const { name, value } = event.target;
    const updatedFilters = { ...filters, [name as string]: value };
    setFilters(updatedFilters);
  };

  const handleSearchQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const updatedFilters = { ...filters, searchQuery: value };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const clearFilters = () => {
    const resetFilters: FilterState = {
      categoryIds: "",
      departmentId: undefined,
      orderStrategy: "mostRecent",
      searchQuery: "",
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <Box
      sx={{
        p: 2,
        my: 2,
        backgroundColor: "#f5f5f5",
        borderRadius: 2,
        boxShadow: 1,
      }}
    >
      <Stack
        direction={isMobile ? "column" : "row"}
        spacing={2}
        sx={{ width: "100%" }}
        alignItems="center"
      >
        {/* Department Filter */}
        <FormControl sx={{ minWidth: 150, flex: 1 }} size="small">
          <InputLabel
            sx={{ color: theme.palette.grey[400] }}
            id="department-filter-label"
            color="secondary"
          >
            Department
          </InputLabel>
          <Select
            onChange={handleSelectChange}
            id="department-filter"
            name="departmentId"
            value={
              filters.departmentId !== undefined
                ? String(filters.departmentId)
                : ""
            }
            label="Department"
            color="secondary"
          >
            {/* <MenuItem value="">
              <em>All Departments</em>
            </MenuItem> */}
            {departments.map((department) => (
              <MenuItem key={department.id} value={department.id}>
                {department.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Category Filter */}
        <FormControl sx={{ minWidth: 150, flex: 1 }} size="small">
          <InputLabel
            sx={{ color: theme.palette.grey[400] }}
            color="secondary"
            id="category-filter-label"
          >
            Category
          </InputLabel>
          <Select
            labelId="category-filter-label"
            id="category-filter"
            name="categoryIds"
            value={filters.categoryIds || ""}
            label="Category"
            onChange={handleSelectChange}
            color="secondary"
          >
            {/* <MenuItem value="">
              <em>All Categories</em>
            </MenuItem> */}
            {categories.map((category) => (
              <MenuItem key={category.id} value={category.id}>
                {category.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Sort Order */}
        {/* <FormControl sx={{ minWidth: 150, flex: 1 }} size="small">
          <InputLabel
            sx={{ color: theme.palette.grey[400] }}
            color="secondary"
            id="sort-filter-label"
          >
            Sort By
          </InputLabel>
          <Select
            labelId="sort-filter-label"
            id="sort-filter"
            name="orderStrategy"
            value={filters.orderStrategy || "mostRecent"}
            label="Sort By"
            onChange={handleSelectChange}
            color="secondary"
            startAdornment={
              <InputAdornment position="start">
                <SortIcon fontSize="small" />
              </InputAdornment>
            }
          >
            <MenuItem value="mostRecent">Most Recent</MenuItem>
            <MenuItem value="mostComments">Most Comments</MenuItem>
            <MenuItem value="popular">Most Popular</MenuItem>
            <MenuItem value="mostViewed">Most Viewed</MenuItem>
          </Select>
        </FormControl> */}

        {/* Search Field */}
        <TextField
          size="small"
          name="searchQuery"
          value={filters.searchQuery || ""}
          onChange={handleSearchQueryChange}
          placeholder="Search ideas"
          sx={{ flex: 2 }}
          color="secondary"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        />

        {/* Download Button */}
        <Tooltip title={downloadLoading ? "Downloading..." : "Download Ideas"}>
          <IconButton
            color="secondary"
            onClick={onDownload}
            sx={{ ml: 1 }}
            disabled={downloadLoading}
          >
            {downloadLoading ? (
              <CircularProgress size={24} color="secondary" />
            ) : (
              <DownloadIcon />
            )}
          </IconButton>
        </Tooltip>

        {/* Clear Filters Button */}
        <Button
          variant="outlined"
          color="error"
          size="small"
          startIcon={<ClearIcon />}
          onClick={clearFilters}
          sx={{ minWidth: 120 }}
        >
          Clear All
        </Button>
      </Stack>
    </Box>
  );
};

export default IdeaListingFilter;
