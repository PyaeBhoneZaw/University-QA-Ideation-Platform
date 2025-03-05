import { useEffect, useState } from "react";
import {
  Button,
  IconButton,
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
} from "@mui/material";
import theme from "../theme/theme";
import AddIcon from "@mui/icons-material/Add";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CategoryDialog from "../components/CategoryDialog";
import ConfirmationDialog from "../components/ConfirmationDialog";
import useCategories from "../hooks/useCategories";
import { Category } from "../types/category";

const CategoryPage = () => {
  const [loading, setLoading] = useState(true); 
  const [categories, setCategories] = useState<Category[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<string | null>(null);

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { fetchCategories, deleteCategory } = useCategories();

  useEffect(() => {
    const getCategories = async () => {
      try {
        setLoading(true);
        const response = await fetchCategories();
        setCategories(response?.result?.categories || []);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };

    getCategories();
  }, []);

  const handleAddClick = () => {
    setSelectedCategory(null);
    setDialogOpen(true);
  };

  const handleEditClick = (category: Category) => {
    setSelectedCategory(category);
    setDialogOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setCategoryToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (categoryToDelete) {
      try {
        await deleteCategory(categoryToDelete);
        const response = await fetchCategories();
        setCategories(response?.result?.categories || []);
      } catch (error) {
        console.error("Error deleting category:", error);
      } finally {
        setDeleteDialogOpen(false);
        setCategoryToDelete(null);
      }
    }
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    setCategoryToDelete(null);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setSelectedCategory(null);
  };

  const handleSave = async () => {
    const response = await fetchCategories();
    setCategories(response?.result?.categories || []);
  };

  const renderTable = () => (
    <TableContainer
      component={Paper}
      sx={{ marginTop: 2, boxShadow: 1, borderRadius: 2 }}
    >
      <Table>
        <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
          <TableRow>
            <TableCell
              align="center"
              sx={{ fontWeight: "bold", width: isMobile ? "20%" : "10%", borderRight: "1px solid #ddd" }}
            >
              No.
            </TableCell>
            <TableCell
              align="center"
              sx={{ fontWeight: "bold", width: isMobile ? "50%" : "60%", borderRight: "1px solid #ddd" }}
            >
              Category
            </TableCell>
            <TableCell align="center" sx={{ fontWeight: "bold", borderRight: "1px solid #ddd" }}>
              Action
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={3} align="center" sx={{ padding: "16px" }}>
                <CircularProgress sx={{ color: "#49454F" }} />
              </TableCell>
            </TableRow>
          ) : categories.length > 0 ? (
            categories.map((category, index) => (
              <TableRow
                key={category.id}
                sx={{ borderBottom: "1px solid #ddd" }}
              >
                <TableCell align="center" sx={{ borderRight: "1px solid #ddd" }}>{index + 1}</TableCell>
                <TableCell align="center" sx={{ borderRight: "1px solid #ddd" }}>{category.name}</TableCell>
                <TableCell
                  align="center"
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    gap: isMobile ? 1 : 4,
                  }}
                >
                  <IconButton
                    sx={{
                      backgroundColor: "#28a745",
                      color: "white",
                      padding: isMobile ? "8px" : "8px 35px",
                      borderRadius: "15px",
                      "&:hover": { backgroundColor: "#218838" },
                    }}
                    onClick={() => handleEditClick(category)}
                  >
                    <ModeEditOutlineOutlinedIcon />
                  </IconButton>
                  <IconButton
                    sx={{
                      backgroundColor: "#dc3545",
                      color: "white",
                      padding: isMobile ? "8px" : "8px 35px",
                      borderRadius: "15px",
                      "&:hover": { backgroundColor: "#c82333" },
                    }}
                    onClick={() => handleDeleteClick(category.id)}
                  >
                    <DeleteOutlineOutlinedIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          ) : (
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

        <CategoryDialog
          mode={selectedCategory ? "edit" : "add"}
          categoryData={selectedCategory}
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
