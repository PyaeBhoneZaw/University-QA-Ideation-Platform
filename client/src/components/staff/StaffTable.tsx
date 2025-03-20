import React from "react";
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
} from "@mui/material";
import { ActionIconBtn } from "../../styles/customStyles";
import { User } from "../../types/user";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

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

    const slicedStaffs = Array.isArray(staffs)
        ? staffs.slice(
            (currentPage - 1) * itemsPerPage,
            currentPage * itemsPerPage
        )
        : [];

    return (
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
                                <TableRow key={staff.id} sx={{ borderBottom: "1px solid #ddd" }}>
                                    <TableCell align="center" sx={{ borderRight: "1px solid #ddd" }}>
                                        {overallIndex + 1}
                                    </TableCell>

                                    <TableCell align="center" sx={{ borderRight: "1px solid #ddd" }}>
                                        {staff.role || "N/A"}
                                    </TableCell>

                                    <TableCell align="center" sx={{ borderRight: "1px solid #ddd" }}>
                                        {staff.fullname}
                                    </TableCell>

                                    <TableCell align="center" sx={{ borderRight: "1px solid #ddd" }}>
                                        {staff.email || "N/A"}
                                    </TableCell>

                                    <TableCell align="center" sx={{ borderRight: "1px solid #ddd" }}>
                                        {staff.status || "ACTIVE"}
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
        </TableContainer>
    );
};

export default StaffTable;