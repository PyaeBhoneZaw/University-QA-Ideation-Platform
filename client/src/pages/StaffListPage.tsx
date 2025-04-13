import React from "react";
import { Typography, useMediaQuery, Box, useTheme } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ConfirmationDialog from "../components/ConfirmationDialog";
import StaffTable from "../components/staff/StaffTableAdmin";
import { CustomCreateBtn } from "../styles/customStyles";
import useAdmin from "../hooks/useAdmin";
import StaffDialog from "../components/staff/StaffDialog";
import { useUserStore } from "../stores/useUserStore";
import { useDepartment } from "../hooks/departments/useDepartment";
import StaffTableAdmin from "../components/staff/StaffTableAdmin";

const StaffListPage = () => {
  const { loading, members, getAllMembers, deleteStaff } = useAdmin();
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [editDialogMode, setEditDialogMode] = React.useState(false);
  const [selectedStaff, setSelectedStaff] = React.useState(null);
  const { user, setUser, clearUser, staffLoading } = useUserStore();
  const { departments, fetchDepartments } = useDepartment();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  React.useEffect(() => {
    getAllMembers();
    fetchDepartments();
  }, []);

  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 8;

  const handleAddClick = () => {
    setEditDialogMode(false);
    setSelectedStaff(null);
    setDialogOpen(true);
  };

  const handleEditClick = (staff: any) => {
    setEditDialogMode(true);
    setSelectedStaff(staff);
    setDialogOpen(true);
  };

  const handleSaveStaff = async () => {
    await getAllMembers();
    setDialogOpen(false);
  };

  const handleDeleteClick = (id: string) => {
    setUser({ id: id });
    setDeleteDialogOpen(true);
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    clearUser();
  };

  const closeDialog = () => {
    setDialogOpen(false);
    clearUser();
  };

  const handleConfirmDelete = async () => {
    if (user) {
      if (user.id !== null) {
        await deleteStaff(user.id, handleCancelDelete);
        setCurrentPage(1);
      }
    }
  };

  return (
    <React.Fragment>
      <Box
        sx={{ display: "flex", flexDirection: "column", alignItems: "start" }}
      >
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
          <CustomCreateBtn onClick={handleAddClick}>
            <AddIcon sx={{ fontSize: 20 }} />
            Register New Staff
          </CustomCreateBtn>

          <StaffTableAdmin
            loading={loading}
            staffs={members}
            departments={departments}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
            handleEditClick={handleEditClick}
            handleDeleteClick={handleDeleteClick}
          />

          <ConfirmationDialog
            open={deleteDialogOpen}
            title="Delete Staff"
            message="Are you sure you want to delete this staff?"
            onConfirm={handleConfirmDelete}
            onCancel={handleCancelDelete}
            loading={staffLoading}
          />
        </Box>
      </Box>
      <StaffDialog
        onClose={closeDialog}
        open={dialogOpen}
        onSave={handleSaveStaff}
        mode={editDialogMode ? "edit" : "add"}
        staffData={editDialogMode ? selectedStaff : undefined}
        loading={staffLoading}
        departments={departments}
      />
    </React.Fragment>
  );
};

export default StaffListPage;
