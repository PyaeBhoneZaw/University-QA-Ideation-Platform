// Updated IdeaListingFilter.tsx for name-based filtering
import React from "react";
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Stack,
  useTheme,
  useMediaQuery,
  Tooltip,
  CircularProgress,
  SelectChangeEvent,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { Category } from "../../types/category";
import { Department } from "../../types/department";
import { FilterState } from "../../hooks/reports/manager/useManagerReport";
import { CloudDownloadRounded } from "@mui/icons-material";

interface IdeaListingFilterProps {
  departments: Department[];
  categories: Category[];
  onFilterChange: (filters: FilterState) => void;
  onDownload: () => void;
  downloadLoading: boolean;
  filters: FilterState;
  setFilterValue: <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => void;
  resetFilters: () => void;
}

const IdeaListingFilter: React.FC<IdeaListingFilterProps> = ({
  departments,
  categories,
  onFilterChange,
  onDownload,
  downloadLoading,
  filters,
  setFilterValue,
  resetFilters,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const { name, value } = event.target;
    setFilterValue(name as keyof FilterState, value);

    // Optional callback for backward compatibility
    onFilterChange({ ...filters, [name]: value });
  };

  const handleClearFilters = () => {
    resetFilters();
    // Optional callback for backward compatibility
    onFilterChange({
      categoryName: "",
      departmentName: "",
    });
  };

  return (
    <Box
      sx={{
        p: 2,
        my: 2,
        backgroundColor: "#f5f5f5",
        borderRadius: 2,
        boxShadow: 1,
        display: "flex",
        justifyContent: isMobile ? "space-between" : "flex-start",
        flexDirection: isMobile ? "column" : "row",
        width: "100%",
        gap: 2,
      }}
    >
      <Stack
        direction={"row"}
        spacing={2}
        sx={{ flexGrow: 1, mb: isMobile ? 2 : 0 }}
        alignItems="center"
      >
        {/* Department Filter - Using department names */}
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
            name="departmentName"
            value={filters.departmentName || ""}
            label="Department"
            color="secondary"
          >
            <MenuItem value="">
              <em>All Departments</em>
            </MenuItem>
            {departments.map((department) => (
              <MenuItem key={department.id} value={department.name}>
                {department.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Category Filter - Using category names */}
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
            name="categoryName"
            value={filters.categoryName || ""}
            label="Category"
            onChange={handleSelectChange}
            color="secondary"
          >
            <MenuItem value="">
              <em>All Categories</em>
            </MenuItem>
            {categories.map((category) => (
              <MenuItem key={category.id} value={category.name}>
                {category.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      <Stack
        direction={isMobile ? "column" : "row"}
        spacing={2}
        sx={{ mb: isMobile ? 2 : 0 }}
      >
        {/* Download Button */}
        <Tooltip title={downloadLoading ? "Downloading..." : "Download Ideas"}>
          <Button
            variant="contained"
            color="secondary"
            onClick={onDownload}
            sx={{ ml: 1 }}
            disabled={downloadLoading}
            startIcon={
              downloadLoading ? (
                <CircularProgress size={24} color="secondary" />
              ) : (
                <CloudDownloadRounded />
              )
            }
          >
            Download
          </Button>
        </Tooltip>

        {/* Clear Filters Button */}
        <Button
          variant="outlined"
          color="error"
          size="small"
          startIcon={<ClearIcon />}
          onClick={handleClearFilters}
          sx={{ minWidth: 120 }}
        >
          Clear All
        </Button>
      </Stack>
    </Box>
  );
};

export default IdeaListingFilter;
