import React, { useState, useEffect } from "react";
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
  TextField,
  InputAdornment,
  Button,
  Stack,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { Department } from "../../types/department";

interface StaffTableFilterProps {
  departments: Department[];
  roles: string[];
  onFilterChange: (filters: FilterState) => void;
  initialFilters?: FilterState;
}

export interface FilterState {
  department: string;
  role: string;
  searchQuery: string;
}

const StaffTableFilter: React.FC<StaffTableFilterProps> = ({
  departments,
  roles,
  onFilterChange,
  initialFilters,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [filters, setFilters] = useState<FilterState>(
    initialFilters || {
      department: "",
      role: "",
      searchQuery: "",
    }
  );

  // Update filters when initialFilters change
  useEffect(() => {
    if (initialFilters) {
      setFilters(initialFilters);
    }
  }, [initialFilters]);

  const handleSelectChange = (event: SelectChangeEvent) => {
    const { name, value } = event.target;
    const updatedFilters = { ...filters, [name]: value };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const updatedFilters = { ...filters, [name]: value };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const clearFilters = () => {
    const resetFilters = {
      department: "",
      role: "",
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
      >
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

        <FormControl sx={{ minWidth: 150, flex: 1 }} size="small">
          <InputLabel
            sx={{ color: theme.palette.grey[400] }}
            color="secondary"
            id="role-filter-label"
          >
            Role
          </InputLabel>
          <Select
            labelId="role-filter-label"
            id="role-filter"
            name="role"
            value={filters.role}
            label="Role"
            onChange={handleSelectChange}
            color="secondary"
          >
            <MenuItem value="">
              <em>All Roles</em>
            </MenuItem>
            {roles.map((role) => (
              <MenuItem key={role} value={role}>
                {role}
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
