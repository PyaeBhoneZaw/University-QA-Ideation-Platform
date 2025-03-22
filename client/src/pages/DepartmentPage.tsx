import React from "react";
import {
    Box,
    Pagination,
    Typography,
    useMediaQuery,
    useTheme
} from "@mui/material"
import AddIcon from "@mui/icons-material/Add";
import { CustomCreateBtn } from "../styles/customStyles"
import { useDepartmentStore } from "../stores/useDepartmentsStore";
import { useDepartment } from "../hooks/departments/useDepartment";
import { Department } from "../types/department";
import DynamicTable from "../components/utils/DynamicTable";
import ConfirmationDialog from "../components/ConfirmationDialog";
import EntityDialog from "../components/utils/EntityDialog";

const DepartmentPage = () => {

    const {
        departments,
        departmentsLoading,
        departmentLoading,
        department,
        setDepartment,
        clearDepartment,
    } = useDepartmentStore();

    const { fetchDepartments, createDepartment, editDepartment, delteDepartment } = useDepartment();

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
    const [dialogMode, setDialogMode] = React.useState<"add" | "edit">("add");
    const [dialogOpen, setDialogOpen] = React.useState(false);


    // Pagination
    const [currentPage, setCurrentPage] = React.useState(1);
    const itemsPerPage = 5;
    const totalPages = Math.ceil(departments?.length / itemsPerPage);
    const columns: Column<Department>[] = [
        { header: "Deaprtment", accessor: "name", width: isMobile ? "50%" : "60%" },
    ];

    React.useEffect(() => {
        fetchDepartments();
        clearDepartment();
    }, [])


    const handleAddClick = () => {
        clearDepartment();
        setDialogMode("add");
        setDialogOpen(true);
    };;

    const handleEditClick = (department: Department) => {
        setDepartment(department);
        setDialogMode("edit");
        setDialogOpen(true);
    };

    const handleDialogClose = () => {
        setDialogOpen(false);
        clearDepartment();
    };

    const handleSave = async () => {
        clearDepartment();
        fetchDepartments();
        setCurrentPage(1);
    };

    const handleDeleteClick = (id: string) => {
        setDepartment({
            id: Number(id),
        });
        setDeleteDialogOpen(true);
    };

    const handleCancelDelete = () => {
        setDeleteDialogOpen(false);
        clearDepartment();
    };

    const handleConfirmDelete = async () => {
        if (department) {
            if (department.id !== null) {
                await delteDepartment(department.id, handleCancelDelete);
                setCurrentPage(1);
            }
        }
    };



    return (
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "start" }}>
            <Typography variant="h5" sx={{ marginBottom: 5, fontWeight: "bold" }}>
                Departments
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
                    New Department
                </CustomCreateBtn>

                <DynamicTable
                    data={departments}
                    columns={columns}
                    loading={departmentsLoading}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                    noDataMessage="No departments found."
                    currentPage={currentPage}
                    itemsPerPage={itemsPerPage}
                    isMobile={isMobile}
                    showDeleteAction={false}
                    showCoor={true}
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

                <EntityDialog<Department>
                    mode={dialogMode}
                    itemData={department}
                    open={dialogOpen}
                    onClose={handleDialogClose}
                    onSave={handleSave}
                    title={dialogMode === "add" ? "Add New Department" : "Edit Department"}
                    fields={{
                        name: "Department Name",
                        placeholder: "Enter department name...",
                    }}
                    onCreate={(value, onClose) => createDepartment(value, onClose)}
                    onEdit={(id, value, onClose) =>
                        editDepartment(id, { name: value }, onClose)
                    }
                    loading={departmentLoading}
                />

                <ConfirmationDialog
                    open={deleteDialogOpen}
                    title="Delete Department"
                    message="Are you sure you want to delete this department?"
                    onConfirm={handleConfirmDelete}
                    onCancel={handleCancelDelete}
                    loading={departmentLoading}
                />
            </Box>
        </Box>
    )
}

export default DepartmentPage