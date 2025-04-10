import { Box, Chip, Typography } from "@mui/material";
import React from "react";
import IdeaLists from "../../components/ideas/IdeaLists";
import { useIdeas } from "../../hooks/ideas/useIdeas";
import { useCategory } from "../../hooks/categories/useCategory";
import { useAuthStore } from "../../stores/useAuthStore";
import { Close, FilterAltOutlined, SortSharp } from "@mui/icons-material";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { FilterDialog } from "../../components/FIlterDialog";
import { SortDialog } from "../../components/SortDialog";

interface Filters {
  categoryIds?: string;
  orderStrategy?: "mostComments" | "mostRecent" | "popular" | "mostViewed";
}

const IdeaSubmissions = () => {
  const { user } = useAuthStore();
  //const [departmentId, setDepartmentId] = React.useState(user?.departmentId);

  const [showFilterDialog, setShowFilterDialog] =
    React.useState<boolean>(false);
  const [showSortDialog, setShowSortDialog] = React.useState<boolean>(false);
  const [filters, setFilters] = React.useState<Filters>({});

  const { clearIdea } = useIdeaStore();
  const { fetchIdeas } = useIdeas();
  const { fetchCategories } = useCategory();

  // Handle applying sort
  const handleSortApply = (sort: string) => {
    setFilters((prev) => ({
      ...prev,
      orderStrategy: sort as Filters["orderStrategy"],
    }));
  };

  // Handle applying filters
  const handleFilterApply = (selectedCategories: number[]) => {
    setFilters((prev) => ({
      ...prev,
      categoryIds: JSON.stringify(selectedCategories),
    }));
  };

  // Handle removing filters
  const handleRemoveFilter = () => {
    setFilters((prev) => ({
      ...prev,
      categoryIds: undefined,
    }));
  };

  // Handle removing sort
  const handleRemoveSort = () => {
    setFilters((prev) => ({
      ...prev,
      orderStrategy: undefined,
    }));
  };

  // Fetch ideas whenever filters change
  React.useEffect(() => {
    fetchIdeas(filters);
  }, [filters]);

  // Initial fetch for ideas and categories
  React.useEffect(() => {
    fetchIdeas();
    fetchCategories();
    clearIdea();
  }, []);

  return (
    <React.Fragment>
      <Box mx={{ xs: 2, sm: 6, md: 10 }}>
        <Typography variant="h5" color="secondary" fontWeight="bold">
          Idea Submissions
        </Typography>
      </Box>
      <Box display="flex" justifyContent="flex-end" width="100%" mt={3}>
        <Box display="flex" alignItems="center" gap={1}>
          {/* Filter Chip (only shows if categoryIds exist) */}
          {filters.categoryIds && (
            <Chip
              label="Filter by Category"
              onDelete={handleRemoveFilter}
              deleteIcon={<Close />}
              sx={{
                backgroundColor: "info.main",
                color: "common.white",
                "& .MuiChip-deleteIcon": {
                  color: "white",
                },
              }}
            />
          )}
          {/* Sort Chip (only shows if orderStrategy exists) */}
          {filters.orderStrategy && (
            <Chip
              label={`Sort: ${filters.orderStrategy}`}
              onDelete={handleRemoveSort}
              deleteIcon={<Close />}
              sx={{
                backgroundColor: "info.main",
                color: "common.white",
                "& .MuiChip-deleteIcon": {
                  color: "white",
                },
              }}
            />
          )}

          <FilterAltOutlined
            fontSize="large"
            sx={{ cursor: "pointer", mr: 3 }}
            onClick={() => setShowFilterDialog(true)}
          />
          <SortSharp
            fontSize="large"
            sx={{ cursor: "pointer", mr: 3 }}
            onClick={() => setShowSortDialog(true)}
          />
        </Box>
      </Box>
      <IdeaLists />
      {/* Pass preselected filters and sorts to dialogs */}
      <FilterDialog
        open={showFilterDialog}
        onClose={() => setShowFilterDialog(false)}
        onApply={handleFilterApply}
        preselectedCategories={
          filters.categoryIds ? JSON.parse(filters.categoryIds) : []
        }
      />
      <SortDialog
        open={showSortDialog}
        onClose={() => setShowSortDialog(false)}
        onApply={handleSortApply}
        preselectedSort={filters.orderStrategy}
      />
    </React.Fragment>
  );
};

export default IdeaSubmissions;
