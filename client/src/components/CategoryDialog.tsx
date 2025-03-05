import { useEffect, useState } from "react";
import { Box, Button, DialogTitle } from "@mui/material";
import theme from "../theme/theme";
import { CustomCategoryDialog, CustomTextField } from "../styles/customStyles";
import useCategories from "../hooks/useCategories";
import { Category } from "../types/category";

interface CategoryDialogProps {
    mode: "add" | "edit";
    categoryData?:  Category | null;
    open: boolean;
    onClose: () => void; 
    onSave: () => void; 
}

const CategoryDialog = ({ mode, categoryData, open, onClose, onSave }: CategoryDialogProps) => {
    const { createCategory, updateCategory, addLoading } = useCategories();

    const [categoryName, setCategoryName] = useState("");
    const [error, setError] = useState(false);

    useEffect(() => {
        if (mode === "edit" && categoryData) {
            setCategoryName(categoryData.name);
        } else {
            setCategoryName(""); 
        }
    }, [mode, categoryData]);

    const handleSave = async () => {
        if (!categoryName.trim()) {
            setError(true);
            return;
        }

        if (mode === "add") {
            await createCategory(categoryName);
        } else if (mode === "edit" && categoryData) {
            await updateCategory(categoryData.id, categoryName);
        }

        onSave();
        onClose();
    };

    return (
        <CustomCategoryDialog open={open} onClose={onClose}>
            <DialogTitle
                fontFamily={theme.typography.fontFamily[1]}
                sx={{ fontWeight: "bold", color: "secondary.main" }}
            >
                Category
            </DialogTitle>
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 2, marginBottom: 4, px: { xs: 3, md: 8 } }}>
                <CustomTextField
                    required
                    color="secondary"
                    margin="dense"
                    fullWidth
                    hiddenLabel
                    variant="outlined"
                    size="small"
                    value={categoryName}
                    onChange={(e) => {
                        setCategoryName(e.target.value);
                        setError(false);
                    }}
                    error={error}
                    helperText={error ? "Category name cannot be empty" : ""}
                />
            </Box>

            <Box display="flex" flexDirection="row" gap={4} sx={{ marginBottom: 3, justifyContent: "center" }}>
                <Button
                    sx={{
                        borderRadius: 2,
                        px: 5,
                        py: 1,
                    }}
                    onClick={handleSave}
                    color="secondary"
                    variant="contained"
                    disabled={addLoading}
                    
                >
                    {addLoading ? "Saving..." : "Save"}
                </Button>
                <Button
                    sx={{
                        borderRadius: 2,
                        px: 5,
                        py: 1,
                        backgroundColor: "#BDBDBD",
                        color: "#FFFFFF",
                        "&:hover": { backgroundColor: "#A5A5A5" },
                    }}
                    onClick={onClose}
                    color="secondary"
                >
                    Cancel
                </Button>
            </Box>
        </CustomCategoryDialog>
    );
};

export default CategoryDialog;