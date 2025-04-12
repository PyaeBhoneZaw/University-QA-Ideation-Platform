import React, { useEffect, useMemo, useState } from "react";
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
  IconButton,
  Tooltip,
  alpha,
  useMediaQuery,
  Chip,
  Box,
  Pagination,
  Typography,
  TableSortLabel,
} from "@mui/material";
import StaffTableFilter, { FilterState } from "./StaffTableFilter";
import { User } from "../../types/user";
import { Department } from "../../types/department";
import { useAuthStore } from "../../stores/useAuthStore";
import {
  ActionIconBtn,
  CustomTableCell,
  DashboardPaperCard,
} from "../../styles/customStyles";
import StaffDetailModal from "../../components/staff/StaffDetailInfo";
import useAuth from "../../hooks/useAuth";
import {
  DeleteOutlineOutlined,
  ModeEditOutlineOutlined,
} from "@mui/icons-material";
import { CustomSortIcon } from "../../pages/coordinator/StaffContributionReport";

interface StaffTableProps {
  users?: User[];
  staffs?: User[];
  departments: Department[];
  isLoading?: boolean;
  loading?: boolean;
  isActionLoading?: boolean;
  onDisableUser?: (user: User) => void;
  onEnableUser?: (user: User) => void;
  handleEditClick?: (staff: User) => void;
  handleDeleteClick?: (id: string) => void;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  itemsPerPage?: number;
  isMobile?: boolean;
  title?: string;
}

const StaffTable: React.FC<StaffTableProps> = ({
  users,
  staffs,
  departments,
  isLoading,
  loading,
  onDisableUser,
  onEnableUser,
  handleEditClick,
  handleDeleteClick,
  currentPage: externalCurrentPage,
  onPageChange,
  itemsPerPage = 8,
  isMobile: externalIsMobile,
  title = "Staff Listings",
}) => {
  const theme = useTheme();
  const { user } = useAuthStore();
  const { authme } = useAuth();
  const [userData, setUserData] = useState(null);
  const [loadingAuthData, setLoadingAuthData] = useState(false);
  const isManager = user?.role === "QA_MANAGER";
  const defaultIsMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isMobile =
    externalIsMobile !== undefined ? externalIsMobile : defaultIsMobile;

  // Combine users and staffs
  const allUsers = users || staffs || [];

  const [filteredStaffs, setFilteredStaffs] = useState<User[]>([]);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedViewStaff, setSelectedViewStaff] = useState<User | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    department: "",
    status: "",
    searchQuery: "",
  });

  const [sortConfig, setSortConfig] = useState<{
    field: "role" | "name";
    direction: "asc" | "desc";
  }>({
    field: "name",
    direction: "asc",
  });

  // Pagination
  const [internalCurrentPage, setInternalCurrentPage] = useState(1);
  const actualCurrentPage = externalCurrentPage || internalCurrentPage;
  const actualSetPage = onPageChange || setInternalCurrentPage;

  const totalPages = Math.ceil(filteredStaffs.length / itemsPerPage);

  const sortedFilteredStaffs = useMemo(() => {
    return [...filteredStaffs].sort((a, b) => {
      let valueA, valueB;

      if (sortConfig.field === "name") {
        valueA = a.fullname.toLowerCase().trim();
        valueB = b.fullname.toLowerCase().trim();
      } else if (sortConfig.field === "role") {
        valueA = a.role ? a.role.toLowerCase().trim() : "";
        valueB = b.role ? b.role.toLowerCase().trim() : "";
      } else {
        return 0;
      }

      if (sortConfig.direction === "asc") {
        return valueA.localeCompare(valueB);
      } else {
        return valueB.localeCompare(valueA);
      }
    });
  }, [filteredStaffs, sortConfig]);

  const slicedStaffs = sortedFilteredStaffs.slice(
    (actualCurrentPage - 1) * itemsPerPage,
    actualCurrentPage * itemsPerPage
  );

  useEffect(() => {
    const fetchUserData = async () => {
      setLoadingAuthData(true);
      const data = await authme();
      if (data) {
        setUserData(data.result);
      }
      setLoadingAuthData(false);
    };

    fetchUserData();
  }, []);

  const handleSort = (field: "role" | "name") => {
    setSortConfig((prevConfig) => {
      if (prevConfig.field === field) {
        return {
          ...prevConfig,
          direction: prevConfig.direction === "asc" ? "desc" : "asc",
        };
      } else {
        return {
          field,
          direction: "asc",
        };
      }
    });
  };

  useEffect(() => {
    actualSetPage(1);
  }, [filters]);

  useEffect(() => {
    if (allUsers && allUsers.length > 0) {
      applyFilters(allUsers);
    }
  }, [allUsers, filters]);

  const handleCloseDetailModal = () => {
    setDetailModalOpen(false);
  };

  const applyFilters = (data: User[]) => {
    let result = [...data];

    // Filter by department
    if (filters.department) {
      result = result.filter(
        (staff) => staff?.department?.name === filters.department
      );
    }

    // Filter by status
    if (filters.status) {
      switch (filters.status) {
        case "Active":
          result = result.filter((staff) => !staff.isDisabled);
          break;

        case "Disabled":
          result = result.filter((staff) => staff.isDisabled);
          break;
      }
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
  };

  // Handle filter changes
  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const isDataLoading = isLoading || loading || false;

  return (
    <React.Fragment>
      <StaffDetailModal
        open={detailModalOpen}
        onClose={handleCloseDetailModal}
        staff={selectedViewStaff}
      />
      <Typography variant={isMobile ? "h6" : "h5"} fontWeight="bold">
        {title}
      </Typography>
      <DashboardPaperCard
        sx={{
          mt: 3,
          padding: { xs: 1, md: 3 },
        }}
      >
        {userData?.department?.name && (
          <Typography
            variant={isMobile ? "body1" : "h6"}
            fontWeight="bold"
            color="secondary.light"
          >
            {userData?.department?.name}
          </Typography>
        )}
        <StaffTableFilter
          filters={filters}
          onFilterChange={handleFilterChange}
          departments={departments}
          showDepartmentFilter={isManager}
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
                <CustomTableCell sx={{ cursor: "pointer", minWidth: 200 }}>
                  <TableSortLabel
                    active={sortConfig?.field === "role"}
                    direction={sortConfig?.direction}
                    onClick={() => handleSort("role")}
                    IconComponent={() => (
                      <CustomSortIcon
                        active={sortConfig.field === "role"}
                        direction={sortConfig.direction}
                      />
                    )}
                    sx={{
                      ".MuiTableSortLabel-icon": {
                        color: `${theme.palette.primary.dark} !important`,
                      },
                      "&:hover": {
                        color: "primary.dark",
                      },
                    }}
                  >
                    Role
                  </TableSortLabel>
                </CustomTableCell>
                <CustomTableCell sx={{ cursor: "pointer", minWidth: 200 }}>
                  <TableSortLabel
                    active={sortConfig?.field === "name"}
                    direction={sortConfig?.direction}
                    onClick={() => handleSort("name")}
                    IconComponent={() => (
                      <CustomSortIcon
                        active={sortConfig.field === "name"}
                        direction={sortConfig.direction}
                      />
                    )}
                    sx={{
                      ".MuiTableSortLabel-icon": {
                        color: `${theme.palette.primary.dark} !important`,
                      },
                      "&:hover": {
                        color: "primary.dark",
                      },
                    }}
                  >
                    Name
                  </TableSortLabel>
                </CustomTableCell>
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
                    width: isMobile ? "15%" : "10%",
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
                  }}
                >
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {isDataLoading && (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    align="center"
                    sx={{ padding: "16px" }}
                  >
                    <CircularProgress sx={{ color: "#49454F" }} />
                  </TableCell>
                </TableRow>
              )}
              {!isDataLoading &&
                filteredStaffs.length > 0 &&
                slicedStaffs.map((staff, index) => {
                  const overallIndex =
                    (actualCurrentPage - 1) * itemsPerPage + index;
                  return (
                    <TableRow key={staff.id}>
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
                        sx={{
                          borderRight: "1px solid #ddd",
                          fontWeight: "medium",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {staff.fullname}
                        </Box>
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
                        {staff?.department?.name || "N/A"}
                      </TableCell>

                      <TableCell
                        align="center"
                        sx={{ borderRight: "1px solid #ddd" }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            gap: 0.5,
                          }}
                        >
                          {staff.isDisabled && (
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

                          {!staff.isDisabled && (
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
                        </Box>
                      </TableCell>

                      <TableCell
                        align="center"
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          gap: isMobile ? 1 : 2,
                        }}
                      >
                        {handleEditClick && (
                          <Tooltip title="Edit Staff">
                            <ActionIconBtn
                              isEdit={true}
                              onClick={() => handleEditClick(staff)}
                            >
                              <ModeEditOutlineOutlined />{" "}
                            </ActionIconBtn>
                          </Tooltip>
                        )}

                        {handleDeleteClick && (
                          <Tooltip title="Delete Staff">
                            <ActionIconBtn
                              isEdit={false}
                              onClick={() => handleDeleteClick(staff?.id)}
                            >
                              <DeleteOutlineOutlined />{" "}
                            </ActionIconBtn>{" "}
                          </Tooltip>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              {!isDataLoading && filteredStaffs.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    align="center"
                    sx={{ padding: "16px" }}
                  >
                    No staffs found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {!isDataLoading && filteredStaffs.length > 0 && (
          <Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
            <Pagination
              count={totalPages}
              page={actualCurrentPage}
              onChange={(_, value) => actualSetPage(value)}
              variant="outlined"
              shape="rounded"
              color="secondary"
            />
          </Box>
        )}
      </DashboardPaperCard>
    </React.Fragment>
  );
};

export default StaffTable;
