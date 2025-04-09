import React, { useEffect, useState } from "react";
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
  Menu,
  MenuItem,
  Tooltip,
  alpha,
  useMediaQuery,
  Chip,
  Box,
  Pagination,
  Typography,
} from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";
import VisibilityIcon from "@mui/icons-material/Visibility";
import BlockIcon from "@mui/icons-material/Block";
import StaffTableFilter, { FilterState } from "./StaffTableFilter";
import { User } from "../../types/user";
import { Department } from "../../types/department";
import { useAuthStore } from "../../stores/useAuthStore";
import { DashboardPaperCard } from "../../styles/customStyles";
import StaffDetailModal from "../../components/staff/StaffDetailInfo";
import useAuth from "../../hooks/useAuth";

interface StaffTableProps {
  users: User[];
  departments: Department[];
  isLoading: boolean;
  isActionLoading: boolean;
  onBlockUser?: (user: User) => void;
  onUnblockUser?: (user: User) => void;
  onDisableUser?: (user: User) => void;
  onEnableUser?: (user: User) => void;
  title?: string;
}

const StaffTable: React.FC<StaffTableProps> = ({
  users,
  departments,
  isLoading,
  isActionLoading,
  onBlockUser,
  onUnblockUser,
  onDisableUser,
  onEnableUser,
  title = "Staff Listings",
}) => {
  const theme = useTheme();
  const { user } = useAuthStore();
  const { authme } = useAuth();
  const [userData, setUserData] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const isManager = user?.role === "QA_MANAGER";
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [filteredStaffs, setFilteredStaffs] = useState<User[]>([]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedStaff, setSelectedStaff] = useState<User | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedViewStaff, setSelectedViewStaff] = useState<User | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    department: "",
    status: "",
    searchQuery: "",
  });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredStaffs?.length / itemsPerPage);

  const slicedStaffs = Array.isArray(filteredStaffs)
    ? filteredStaffs.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      )
    : [];

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      const data = await authme();
      if (data) {
        setUserData(data.result);
      }
      setLoading(false);
    };

    fetchUserData();
  }, []);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  // Apply filters when users or filters change
  useEffect(() => {
    if (users && users.length > 0) {
      applyFilters(users);
    }
  }, [users, filters]);

  // Modal handlers
  const handleViewStaff = (staff: User) => {
    setSelectedViewStaff(staff);
    setDetailModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setDetailModalOpen(false);
  };

  // Apply all filters to the users data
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
          result = result.filter(
            (staff) => !staff.isBlocked && !staff.isDisabled
          );
          break;
        case "Blocked":
          result = result.filter((staff) => staff.isBlocked);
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

  // Settings menu handlers
  const handleSettingsClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    staff: User
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedStaff(staff);
  };

  const handleSettingsClose = () => {
    setAnchorEl(null);
  };

  const handleUserAction = (
    action: "block" | "unblock" | "disable" | "enable"
  ) => {
    if (!selectedStaff) return;

    switch (action) {
      case "block":
        onBlockUser?.(selectedStaff);
        break;
      case "unblock":
        onUnblockUser?.(selectedStaff);
        break;
      case "disable":
        onDisableUser?.(selectedStaff);
        break;
      case "enable":
        onEnableUser?.(selectedStaff);
        break;
    }

    if (!isActionLoading) {
      handleSettingsClose();
    }
  };

  // Handle filter changes
  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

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
        <Typography
          variant={isMobile ? "body1" : "h6"}
          fontWeight="bold"
          color="secondary.light"
        >
          {userData?.department?.name}
        </Typography>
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
                {isManager && (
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
                )}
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
              {isLoading && (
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
              {!isLoading &&
                filteredStaffs.length > 0 &&
                slicedStaffs?.map((staff, index) => {
                  const overallIndex = (currentPage - 1) * itemsPerPage + index;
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
                          {staff.isBlocked && (
                            <Tooltip title="Blocked User">
                              <BlockIcon
                                fontSize="small"
                                sx={{
                                  ml: 1,
                                  color: theme.palette.error.main,
                                  fontSize: "16px",
                                }}
                              />
                            </Tooltip>
                          )}
                        </Box>
                      </TableCell>

                      <TableCell
                        align="center"
                        sx={{ borderRight: "1px solid #ddd" }}
                      >
                        {staff.email || "N/A"}
                      </TableCell>

                      {isManager && (
                        <TableCell
                          align="center"
                          sx={{ borderRight: "1px solid #ddd" }}
                        >
                          {staff?.department?.name || "N/A"}
                        </TableCell>
                      )}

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
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => handleViewStaff(staff)}
                          >
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        {isManager && (
                          <Tooltip title="Settings">
                            <IconButton
                              color="info"
                              size="small"
                              onClick={(e) => handleSettingsClick(e, staff)}
                            >
                              {isActionLoading ? (
                                <CircularProgress size={20} />
                              ) : (
                                <SettingsIcon fontSize="small" />
                              )}
                            </IconButton>
                          </Tooltip>
                        )}

                        <Menu
                          anchorEl={anchorEl}
                          open={Boolean(anchorEl)}
                          onClose={handleSettingsClose}
                          slotProps={{
                            paper: {
                              elevation: 2,
                              sx: {
                                boxShadow: "0 0 1.5px  rgba(0, 0, 0, 0.1)",
                              },
                            },
                          }}
                        >
                          {selectedStaff?.isDisabled ? (
                            <MenuItem
                              onClick={() => handleUserAction("enable")}
                            >
                              Enable User
                            </MenuItem>
                          ) : (
                            <MenuItem
                              onClick={() => handleUserAction("disable")}
                            >
                              Disable User
                            </MenuItem>
                          )}

                          {selectedStaff?.isBlocked ? (
                            <MenuItem
                              onClick={() => handleUserAction("unblock")}
                            >
                              Unblock User
                            </MenuItem>
                          ) : (
                            <MenuItem onClick={() => handleUserAction("block")}>
                              Block User
                            </MenuItem>
                          )}
                        </Menu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              {!isLoading && filteredStaffs.length === 0 && (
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
        {!isLoading && filteredStaffs.length > 0 && (
          <Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={(_, value) => setCurrentPage(value)}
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
