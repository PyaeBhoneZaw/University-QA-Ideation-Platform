import React from "react";
import {
  Box,
  Stack,
  FormControl,
  InputLabel,
  Select,
  TextField,
  Button,
  InputAdornment,
  SelectChangeEvent,
  useTheme,
  useMediaQuery,
  MenuItem,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { Department } from "../../types/department";

export interface FilterState {
  department: string;
  status: string;
  searchQuery: string;
}

interface StaffTableFilterProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  departments: Department[];
  showDepartmentFilter?: boolean;
}

const StaffTableFilter: React.FC<StaffTableFilterProps> = ({
  filters,
  onFilterChange,
  departments,
  showDepartmentFilter = true,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Status options
  const statuses = ["Active", "Blocked", "Disabled"];

  const handleSelectChange = (event: SelectChangeEvent) => {
    const { name, value } = event.target;
    onFilterChange({
      ...filters,
      [name]: value,
    });
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    onFilterChange({
      ...filters,
      [name]: value,
    });
  };

  const clearFilters = () => {
    onFilterChange({
      department: "",
      status: "",
      searchQuery: "",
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
      }}
    >
      <Stack
        direction={isMobile ? "column" : "row"}
        spacing={2}
        sx={{ width: "100%" }}
      >
        {showDepartmentFilter && (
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
              name="department"
              value={filters.department}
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
        )}

        <FormControl sx={{ minWidth: 150, flex: 1 }} size="small">
          <InputLabel
            sx={{ color: theme.palette.grey[400] }}
            color="secondary"
            id="status-filter-label"
          >
            Status
          </InputLabel>
          <Select
            labelId="status-filter-label"
            id="status-filter"
            name="status"
            value={filters.status}
            label="Status"
            onChange={handleSelectChange}
            color="secondary"
          >
            <MenuItem value="">
              <em>All Statuses</em>
            </MenuItem>
            {statuses.map((status) => (
              <MenuItem key={status} value={status}>
                {status}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          size="small"
          name="searchQuery"
          value={filters.searchQuery}
          onChange={handleInputChange}
          placeholder="Search by name or email"
          sx={{ flex: 2 }}
          color="secondary"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />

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

export default StaffTableFilter;
