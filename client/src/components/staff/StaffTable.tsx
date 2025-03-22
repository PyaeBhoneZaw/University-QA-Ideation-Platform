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
  Chip,
  alpha,
} from "@mui/material";
import { ActionIconBtn, StatusChip } from "../../styles/customStyles";
import { User } from "../../types/user";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import StaffTableFilter, { FilterState } from "./StaffTableFilter";
import { useDepartment } from "../../hooks/departments/useDepartment";

interface StaffTableProps {
  loading: boolean;
  staffs: User[];
  currentPage: number;
  itemsPerPage: number;
  isMobile: boolean;
  handleEditClick: (staff: User) => void;
  handleDeleteClick: (id: string) => void;
}

const StaffTable: React.FC<StaffTableProps> = ({
  loading,
  staffs,
  currentPage,
  itemsPerPage,
  isMobile,
  handleEditClick,
  handleDeleteClick,
}) => {
  const theme = useTheme();
  const [filteredStaffs, setFilteredStaffs] = React.useState<User[]>(staffs);
  
  const { departments, fetchDepartments } = useDepartment();
  
  React.useEffect(() => {
    fetchDepartments();
  },[]);
  // const departments = ["A", "B", "C"];
  
  const departmentNames = useMemo(() => {
    return departments.map((dept) => dept.name);
  }, [departments]);

  const getDepartmentName = useMemo(() => {
    return (departmentId: number) => {
      const department = departments.find((dept) => dept.id === departmentId);
      return department ? department.name : "N/A";
    };
  }, [departments]);

  const statusOptions = ["Active", "Inactive"]; 
  const roles = Array.from(
    new Set(staffs.map((staff) => staff.role || "Staff"))
  );

  const slicedStaffs = Array.isArray(staffs)
    ? staffs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
    : [];

  const handleFilterChange = (filters: FilterState) => {
    let result = [...staffs];

    // Filter by department
    if (filters.department) {
      result = result.filter(
        (staff) => staff.department === filters.department
      );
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
  };

  return (
    <React.Fragment>
      <StaffTableFilter
        departments={departmentNames}
        roles={roles}
        statuses={statusOptions}
        onFilterChange={handleFilterChange}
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
              staffs.length > 0 &&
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
                     {getDepartmentName(staff.departmentId)}
                    </TableCell>

                    <TableCell
                      align="center"
                      sx={{ borderRight: "1px solid #ddd" }}
                    >
                      <StatusChip
                        label={staff.status || "ACTIVE"}
                        status="ACTIVE"
                      />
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
            {!loading && staffs.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ padding: "16px" }}>
                  No staffs found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>{" "}
    </React.Fragment>
  );
};

export default StaffTable;
