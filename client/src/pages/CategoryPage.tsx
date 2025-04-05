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
import { Category } from "../types/category";
import { useCategoryStore } from "../stores/useCategoriesStore";
import { useCategory } from "../hooks/categories/useCategory";
import { CustomCreateBtn, DashboardPaperCard } from "../styles/customStyles";
import DynamicTable from "../components/utils/DynamicTable";
import EntityDialog from "../components/utils/EntityDialog";

const CategoryPage = () => {
  const {
    categories,
    categoriesLoading,
    categoryLoading,
    category,
    setCategory,
    clearCategory,
  } = useCategoryStore();
  const { fetchCategories, createCategory, editCategory, deleteCategory } =
    useCategory();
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
  const columns: Column<Category>[] = [
    { header: "Category", accessor: "name", width: isMobile ? "50%" : "60%" },
  ];

  const handleAddClick = () => {
    clearCategory();
    setDialogMode("add");
    setDialogOpen(true);
  };

  const handleEditClick = (category: Category) => {
    setCategory(category);
    setDialogMode("edit");
    setDialogOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setCategory({
      id: Number(id),
    });
    setDeleteDialogOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    clearCategory();
  };

  const handleSave = async () => {
    clearCategory();
    fetchCategories();
    setCurrentPage(1);
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    clearCategory();
  };

  const handleConfirmDelete = async () => {
    if (category) {
      if (category.id !== null) {
        await deleteCategory(category.id, handleCancelDelete);
        setCurrentPage(1);
      }
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "start" }}>
      <Typography variant="h5" sx={{ marginBottom: 5, fontWeight: "bold" }}>
        Categories
      </Typography>
      <DashboardPaperCard
        sx={{
          padding: { xs: 1, md: 3 },
          // width: "100%",
          // backgroundColor: "white",

          // borderRadius: "10px",
          // boxShadow: "0px 0px 10px 0px rgba(0,0,0,0.1)",
        }}
      >
        <CustomCreateBtn onClick={handleAddClick}>
          <AddIcon sx={{ fontSize: 20 }} />
          New Category
        </CustomCreateBtn>

        <DynamicTable
          data={categories}
          columns={columns}
          loading={categoriesLoading}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
          noDataMessage="No categories found."
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          isMobile={isMobile}
          showDeleteAction={true}
          showCoor={false}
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

        <EntityDialog<Category>
          mode={dialogMode}
          itemData={category}
          open={dialogOpen}
          onClose={handleDialogClose}
          onSave={handleSave}
          title={dialogMode === "add" ? "Add New Category" : "Edit Category"}
          fields={{
            name: "Category Name",
            placeholder: "Enter category name...",
          }}
          onCreate={(value, onClose) => createCategory(value, onClose)}
          onEdit={(id, value, onClose) =>
            editCategory(id, { name: value }, onClose)
          }
          loading={categoryLoading}
        />

        <ConfirmationDialog
          open={deleteDialogOpen}
          loading={categoryLoading}
          title="Delete Category"
          message="Are you sure you want to delete this category?"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
          //loading={categoryLoading}
        />
      </DashboardPaperCard>
    </Box>
  );
};

export default CategoryPage;
