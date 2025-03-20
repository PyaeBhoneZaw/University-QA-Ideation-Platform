import React, { useState } from "react";
import {
    Typography,
    useMediaQuery,
    Box,
    useTheme,
    Pagination,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ConfirmationDialog from "../components/ConfirmationDialog";
import StaffTable from "../components/staff/StaffTable";
import { CustomCreateBtn } from "../styles/customStyles";
import useAdmin from "../hooks/useAdmin";

const StaffListPage = () => {

    const { addLoading,
        loading,
        members,
        phoneNumError,
        newStaff,
        getAllMembers,
        createNewStaff,
        handleNewStaffOnChange,
        resetAddNewStaff
    } = useAdmin();
    const [dialogOpen, setDialogOpen] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [editDialogMode, setEditDialogMode] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    React.useEffect(() => {
        getAllMembers();
    }, []);

    const [currentPage, setCurrentPage] = React.useState(1);
    const itemsPerPage = 5;
    const totalPages = Math.ceil(members?.length / itemsPerPage);

    const handleAddClick = () => {
        setEditDialogMode(false);
        setDialogOpen(true);
    };;

    const handleEditClick = () => {
        setEditDialogMode(true);
        setDialogOpen(true);
    };

    const handleDeleteClick = (id: string) => {
        setDeleteDialogOpen(true);
    };

    const handleCancelDelete = () => {
        setDeleteDialogOpen(false);
    };

    const handleConfirmDelete = async () => {

    };

    return (
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "start" }}>
            <Typography variant="h5" sx={{ marginBottom: 5, fontWeight: "bold" }}>
                Staff List
            </Typography>
            <Box
                sx={{
                    width: "100%",
                    backgroundColor: "white",
                    padding: { xs: 1, md: 3 },
                    borderRadius: "10px",
                    boxShadow: "0px 0px 10px 0px rgba(0,0,0,0.1)",
                }}
            >
                <CustomCreateBtn
                    onClick={handleAddClick}
                >
                    <AddIcon sx={{ fontSize: 20 }} />
                    New Staff
                </CustomCreateBtn>

                <StaffTable
                    loading={loading}
                    staffs={members}
                    currentPage={currentPage}
                    itemsPerPage={itemsPerPage}
                    isMobile={isMobile}
                    handleEditClick={handleEditClick}
                    handleDeleteClick={handleDeleteClick}
                />

                <Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
                    <Pagination
                        count={totalPages}
                        page={currentPage}
                        onChange={(_, value) => setCurrentPage(value)}
                        variant="outlined"
                        shape="rounded"
                    />
                </Box>

                <ConfirmationDialog
                    open={deleteDialogOpen}
                    title="Delete Staff"
                    message="Are you sure you want to delete this staff?"
                    onConfirm={handleConfirmDelete}
                    onCancel={handleCancelDelete}
                />
            </Box>
        </Box>
    );
};

export default StaffListPage;
