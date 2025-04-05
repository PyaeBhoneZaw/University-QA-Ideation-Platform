import React, { useMemo, useEffect, useRef } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  useTheme,
  alpha,
  Chip,
} from "@mui/material";
import { ActionIconBtn } from "../../styles/customStyles";
import { User } from "../../types/user";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import StaffTableFilter, { FilterState } from "./StaffTableFilter";

interface StaffTableProps {
  loading: boolean;
  staffs: User[];
  departments: { id: number; name: string }[];
  currentPage: number;
  itemsPerPage: number;
  isMobile: boolean;
  handleEditClick: (staff: User) => void;
  handleDeleteClick: (id: string) => void;
  onPageChange?: (page: number) => void;
}

const StaffTable: React.FC<StaffTableProps> = ({
  loading,
  staffs,
  departments,
  currentPage,
  itemsPerPage,
  isMobile,
  handleEditClick,
  handleDeleteClick,
  onPageChange,
}) => {
  const theme = useTheme();
  const [filteredStaffs, setFilteredStaffs] = React.useState<User[]>(staffs);

  // Store the current active filters
  const [activeFilters, setActiveFilters] = React.useState<FilterState>({
    department: "",
    role: "",
    searchQuery: "",
  });

  // Reference to track if this is the initial load
  const isInitialMount = useRef(true);

  // Apply filters whenever staffs change or filters change
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    applyFilters(activeFilters);
  }, [staffs, activeFilters]);

  const roles = useMemo(() => {
    return Array.from(new Set(staffs.map((staff) => staff.role || "Staff")));
  }, [staffs]);

  const applyFilters = (filters: FilterState) => {
    let result = [...staffs];

    // Filter by department
    if (filters.department) {
      const departmentId = departments.find(
        (dept) => dept.name === filters.department
      )?.id;

      if (departmentId !== undefined) {
        result = result.filter((staff) => staff.departmentId === departmentId);
      }
    }

    // Filter by role
    if (filters.role) {
      result = result.filter((staff) => staff.role === filters.role);
    }

    // Filter by search query (name or email)
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (staff) =>
          staff.fullname.toLowerCase().includes(query) ||
          (staff.email && staff.email.toLowerCase().includes(query))
      );
    }

    setFilteredStaffs(result);

    // Reset to page 1 when filters are applied
    if (onPageChange && currentPage > 1) {
      onPageChange(1);
    }
  };

  // Handle filter
  const handleFilterChange = (filters: FilterState) => {
    setActiveFilters(filters);
    applyFilters(filters);
  };

  // paginated staff
  const slicedStaffs = React.useMemo(() => {
    return Array.isArray(filteredStaffs)
      ? filteredStaffs.slice(
          (currentPage - 1) * itemsPerPage,
          currentPage * itemsPerPage
        )
      : [];
  }, [filteredStaffs, currentPage, itemsPerPage]);

  return (
    <React.Fragment>
      <StaffTableFilter
        departments={departments}
        roles={roles}
        onFilterChange={handleFilterChange}
        initialFilters={activeFilters}
      />
      <TableContainer
        component={Paper}
        sx={{ marginTop: 2, boxShadow: 1, borderRadius: 2 }}
      >
        <Table size="small">
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  width: isMobile ? "10%" : "5%",
                  borderRight: "1px solid #ddd",
                }}
              >
                No.
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  width: isMobile ? "15%" : "10%",
                  borderRight: "1px solid #ddd",
                }}
              >
                Role
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  width: isMobile ? "20%" : "15%",
                  borderRight: "1px solid #ddd",
                }}
              >
                Name
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  width: isMobile ? "25%" : "20%",
                  borderRight: "1px solid #ddd",
                }}
              >
                Email
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  width: isMobile ? "25%" : "20%",
                  borderRight: "1px solid #ddd",
                }}
              >
                Department
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  width: isMobile ? "10%" : "10%",
                  borderRight: "1px solid #ddd",
                }}
              >
                Status
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  width: isMobile ? "10%" : "10%",
                  borderRight: "1px solid #ddd",
                }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ padding: "16px" }}>
                  <CircularProgress sx={{ color: "#49454F" }} />
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              filteredStaffs.length > 0 &&
              slicedStaffs?.map((staff, index) => {
                const overallIndex = (currentPage - 1) * itemsPerPage + index;
                return (
                  <TableRow
                    key={staff.id}
                    sx={{ borderBottom: "1px solid #ddd" }}
                  >
                    <TableCell
                      align="center"
                      sx={{ borderRight: "1px solid #ddd" }}
                    >
                      {overallIndex + 1}
                    </TableCell>

                    <TableCell
                      align="center"
                      sx={{ borderRight: "1px solid #ddd" }}
                    >
                      {staff.role || "N/A"}
                    </TableCell>

                    <TableCell
                      align="center"
                      sx={{ borderRight: "1px solid #ddd" }}
                    >
                      {staff.fullname}
                    </TableCell>

                    <TableCell
                      align="center"
                      sx={{ borderRight: "1px solid #ddd" }}
                    >
                      {staff.email || "N/A"}
                    </TableCell>

                    <TableCell
                      align="center"
                      sx={{ borderRight: "1px solid #ddd" }}
                    >
                      {staff.department?.name || "N/A"}
                    </TableCell>

                    <TableCell
                      align="center"
                      sx={{ borderRight: "1px solid #ddd" }}
                    >
                      {staff.isBlocked && !staff.isDisabled && (
                        <Chip
                          label="Blocked"
                          size="small"
                          sx={{
                            height: "20px",
                            px: 1,
                            backgroundColor: alpha(
                              theme.palette.error.main,
                              0.2
                            ),
                            color: theme.palette.error.main,
                          }}
                        />
                      )}
                      {staff.isDisabled && !staff.isBlocked && (
                        <Chip
                          label="Disabled"
                          size="small"
                          sx={{
                            height: "20px",
                            px: 1,
                            backgroundColor: alpha(
                              theme.palette.warning.main,
                              0.2
                            ),
                            color: theme.palette.warning.dark,
                          }}
                        />
                      )}
                      {staff.isDisabled && staff.isBlocked && (
                        <Chip
                          label="Blocked/Disabled"
                          size="small"
                          sx={{
                            height: "20px",
                            px: 1,
                            backgroundColor: alpha(
                              theme.palette.error.main,
                              0.2
                            ),
                            color: theme.palette.error.main,
                          }}
                        />
                      )}
                      {!staff.isBlocked && !staff.isDisabled && (
                        <Chip
                          label="Active"
                          size="small"
                          sx={{
                            px: 1,
                            height: "20px",
                            fontWeight: 600,
                            backgroundColor: alpha(
                              theme.palette.success.main,
                              0.2
                            ),
                            color: theme.palette.success.main,
                          }}
                        />
                      )}
                    </TableCell>

                    <TableCell
                      align="center"
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        gap: isMobile ? 1 : 2,
                      }}
                    >
                      <ActionIconBtn
                        isEdit={true}
                        onClick={() => handleEditClick(staff)}
                      >
                        <ModeEditOutlineOutlinedIcon />
                      </ActionIconBtn>
                      <ActionIconBtn
                        isEdit={false}
                        onClick={() => handleDeleteClick(String(staff.id))}
                      >
                        <DeleteOutlineOutlinedIcon />
                      </ActionIconBtn>
                    </TableCell>
                  </TableRow>
                );
              })}
            {!loading && filteredStaffs.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ padding: "16px" }}>
                  No staffs found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </React.Fragment>
  );
};

export default StaffTable;
