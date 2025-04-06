import React, { useMemo } from "react";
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
  Stack,
  FormControl,
  InputLabel,
  Select,
  TextField,
  Button,
  InputAdornment,
  SelectChangeEvent,
  Typography,
} from "@mui/material";
import { DashboardPaperCard, StatusChip } from "../../styles/customStyles";
import { User } from "../../types/user";
import SettingsIcon from "@mui/icons-material/Settings";
import VisibilityIcon from "@mui/icons-material/Visibility";
import BlockIcon from "@mui/icons-material/Block";
import DoNotDisturbIcon from "@mui/icons-material/DoNotDisturb";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import StaffTableFilter, {
  FilterState,
} from "../../components/staff/StaffTableFilter";
import { useUserStore } from "../../stores/useUserStore";
import { useManagerReport } from "../../hooks/reports/manager/useManagerReport";
import { useDepartmentStore } from "../../stores/useDepartmentsStore";
import { useDepartment } from "../../hooks/departments/useDepartment";
import StaffDetailModal from "../../components/staff/StaffDetailInfo";

const StaffTable: React.FC = () => {
  const theme = useTheme();
  const { users, staffsLoading, staffLoading } = useUserStore();
  const { userActions } = useManagerReport();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { departments } = useDepartmentStore();
  const { fetchDepartments } = useDepartment();

  //Filtering
  const [filteredStaffs, setFilteredStaffs] = React.useState<User[]>([]);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [selectedStaff, setSelectedStaff] = React.useState<User | null>(null);

  //View detail info
  const [detailModalOpen, setDetailModalOpen] = React.useState(false);
  const [selectedViewStaff, setSelectedViewStaff] = React.useState<User | null>(
    null
  );

  // Filter state
  const [filters, setFilters] = React.useState({
    department: "",
    status: "",
    searchQuery: "",
  });

  // Status options for filter
  const statuses = ["Active", "Blocked", "Disabled"];

  // Pagination
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredStaffs?.length / itemsPerPage);

  const slicedStaffs = Array.isArray(filteredStaffs)
    ? filteredStaffs.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      )
    : [];

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  React.useEffect(() => {
    if (users && users.length > 0) {
      applyFilters(users);
    }
  }, [users, filters]);

  React.useEffect(() => {
    fetchDepartments();
  }, []);

  const handleViewStaff = (staff: User) => {
    setSelectedViewStaff(staff);
    setDetailModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setDetailModalOpen(false);
  };

  // Filter handlers
  const handleSelectChange = (event: SelectChangeEvent) => {
    const { name, value } = event.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      department: "",
      status: "",
      searchQuery: "",
    });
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
        userActions?.blockUser(selectedStaff);
        break;
      case "unblock":
        userActions?.unblockUser(selectedStaff);
        break;
      case "disable":
        userActions?.disableUser(selectedStaff);
        break;
      case "enable":
        userActions?.enableUser(selectedStaff);
        break;
    }

    if (!staffLoading) {
      handleSettingsClose();
    }
  };

  return (
    <React.Fragment>
      <StaffDetailModal
        open={detailModalOpen}
        onClose={handleCloseDetailModal}
        staff={selectedViewStaff}
      />
      <Typography variant={isMobile ? "h6" : "h5"} fontWeight="bold">
        Staff Listings
      </Typography>
      <DashboardPaperCard
        sx={{
          mt: 3,
          padding: { xs: 1, md: 3 },
        }}
      >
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
              {staffsLoading && (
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
              {!staffsLoading &&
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

                        <Tooltip title="Settings">
                          <IconButton
                            color="info"
                            size="small"
                            onClick={(e) => handleSettingsClick(e, staff)}
                          >
                            {staffLoading ? (
                              <CircularProgress size={20} />
                            ) : (
                              <SettingsIcon fontSize="small" />
                            )}
                          </IconButton>
                        </Tooltip>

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
              {!staffsLoading && filteredStaffs.length === 0 && (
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
        {!staffsLoading && filteredStaffs.length > 0 && (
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
