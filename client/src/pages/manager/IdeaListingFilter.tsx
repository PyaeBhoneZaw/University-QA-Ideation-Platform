import React from "react";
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
  CircularProgress,
  SelectChangeEvent,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import DownloadIcon from "@mui/icons-material/Download";
import { Category } from "../../types/category";
import { Department } from "../../types/department";
import {
  useManagerReport,
  FilterState,
} from "../../hooks/reports/manager/useManagerReport";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { CloudDownloadRounded } from "@mui/icons-material";

interface IdeaListingFilterProps {
  departments: Department[];
  categories: Category[];
  onFilterChange: (filters: FilterState) => void;
  onDownload: () => void;
  downloadLoading: boolean;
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
  const { filters, setFilterValue } = useManagerReport();

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const { name, value } = event.target;
    const parsedValue = name === "departmentId" ? Number(value) : value;
    setFilterValue(name as keyof FilterState, parsedValue);
    onFilterChange({ ...filters, [name]: parsedValue });
  };

  const clearFilters = () => {
    const resetFilters: FilterState = {
      categoryIds: "",
      departmentId: undefined,
      orderStrategy: "mostRecent",
      //searchQuery: "",
    };
    setFilterValue("categoryIds", "");
    setFilterValue("departmentId", undefined);
    setFilterValue("orderStrategy", "mostRecent");
    //setFilterValue("searchQuery", "");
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
      </Stack>
      {/* Search Field */}
      {/* <TextField
          color="secondary"
          size="small"
          name="searchQuery"
          value={filters.searchQuery || ""}
          onChange={handleSearchQueryChange}
          placeholder="Search ideas"
          sx={{ flex: 2 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        /> */}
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
