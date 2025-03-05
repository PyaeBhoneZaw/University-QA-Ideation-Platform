import React, { useState } from "react";
import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
  Box,
  CircularProgress,
  useTheme,
  Pagination,
  Stack,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CategoryDialog from "../components/CategoryDialog";
import ConfirmationDialog from "../components/ConfirmationDialog";
import { Category } from "../types/category";
import { useCategoryStore } from "../stores/useCategoriesStore";
import { useCategory } from "../hooks/categories/useCategory";
import { ActionIconBtn } from "../styles/customStyles";

const CategoryPage = () => {
  const {
    categories,
    setCategories,
    categoriesLoading,
    category,
    setCategory,
    clearCategory,
  } = useCategoryStore();
  const { fetchCategories, deleteCategory } = useCategory();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"add" | "edit">("add");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  React.useEffect(() => {
    fetchCategories();
    clearCategory();
  }, []);

  // Pagination
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(categories?.length / itemsPerPage);
  const slicedCategories = Array.isArray(categories)
    ? categories.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      )
    : [];

  const handleAddClick = () => {
    clearCategory();
    setDialogMode("add"); // Set mode to "add"
    setDialogOpen(true);
  };;

  const handleEditClick = (category: Category) => {
    setCategory(category);
    setDialogMode("edit"); // Set mode to "edit"
    setDialogOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setCategory({
      id: Number(id),
    });
    setDeleteDialogOpen(true);
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    clearCategory();
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    clearCategory();
  };

  const handleSave = async () => {
    clearCategory();
    fetchCategories();
  };

  const handleConfirmDelete = async () => {
    if (category) {
      if (category.id !== null) {
        await deleteCategory(category.id, handleCancelDelete);
      }
    }
  };
  const renderTable = () => (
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
                width: isMobile ? "20%" : "10%",
                borderRight: "1px solid #ddd",
              }}
            >
              No.
            </TableCell>
            <TableCell
              align="center"
              sx={{
                fontWeight: "bold",
                width: isMobile ? "50%" : "60%",
                borderRight: "1px solid #ddd",
              }}
            >
              Category
            </TableCell>
            <TableCell
              align="center"
              sx={{ fontWeight: "bold", borderRight: "1px solid #ddd" }}
            >
              Action
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {categoriesLoading && (
            <TableRow>
              <TableCell colSpan={3} align="center" sx={{ padding: "16px" }}>
                <CircularProgress sx={{ color: "#49454F" }} />
              </TableCell>
            </TableRow>
          )}
          {!categoriesLoading &&
            categories.length > 0 &&
            slicedCategories?.map((category, index) => {
              const overallIndex = (currentPage - 1) * itemsPerPage + index;
              return (
                <TableRow
                  key={category.id}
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
                    {category.name}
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
                      onClick={() => handleEditClick(category)}
                    >
                      <ModeEditOutlineOutlinedIcon />
                    </ActionIconBtn>
                    <ActionIconBtn
                      isEdit={false}
                      onClick={() => handleDeleteClick(String(category.id))}
                    >
                      <DeleteOutlineOutlinedIcon />
                    </ActionIconBtn>
                  </TableCell>
                </TableRow>
              );
            })}
          {!categoriesLoading && categories.length === 0 && (
            <TableRow>
              <TableCell colSpan={3} align="center" sx={{ padding: "16px" }}>
                No categories found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "start" }}>
      <Typography variant="h5" sx={{ marginBottom: 5, fontWeight: "bold" }}>
        Categories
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
        <Button
          variant="contained"
          color="secondary"
          onClick={handleAddClick}
          sx={{ borderRadius: 5, px: 3, py: 1 }}
        >
          <Typography
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              color: theme.palette?.text?.secondary,
            }}
          >
            <AddIcon sx={{ fontSize: 20 }} />
            New Category
          </Typography>
        </Button>
        {renderTable()}

        <Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(_, value) => setCurrentPage(value)}
            color="primary"
            shape="rounded"
          />
        </Box>
        <CategoryDialog
          categoryData={category}
          mode={dialogMode}
          open={dialogOpen}
          onClose={handleDialogClose}
          onSave={handleSave}
        />

        <ConfirmationDialog
          open={deleteDialogOpen}
          title="Delete Category"
          message="Are you sure you want to delete this category?"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      </Box>
    </Box>
  );
};

export default CategoryPage;
