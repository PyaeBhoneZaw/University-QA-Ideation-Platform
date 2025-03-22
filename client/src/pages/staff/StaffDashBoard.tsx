import { Box, Typography, Chip } from "@mui/material";
import React from "react";
import { useAuthStore } from "../../stores/useAuthStore";
import IdeaLists from "../../components/ideas/IdeaLists";
import IdeaSubmissionDialog from "../../components/ideas/IdeaSubmissionDialog";
import { useIdeas } from "../../hooks/ideas/useIdeas";
import { useCategory } from "../../hooks/categories/useCategory";
import { useIdeaStore } from "../../stores/useIdeaStore";
import IdeaSubmitBtn from "../../components/ideas/IdeaSubmitBtn";
import { FilterDialog } from "../../components/FIlterDialog";
import { SortDialog } from "../../components/SortDialog";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import SortSharpIcon from "@mui/icons-material/SortSharp";
import CloseIcon from "@mui/icons-material/Close";

interface Filters {
  categoryIds?: string;
  orderStrategy?: "mostComments" | "mostRecent" | "popular" | "mostViewed";
}

const StaffDashBoard: React.FC = () => {
  const [showDialog, setShowDialog] = React.useState<boolean>(false);
  const [showFilterDialog, setShowFilterDialog] =
    React.useState<boolean>(false);
  const [showSortDialog, setShowSortDialog] = React.useState<boolean>(false);
  const [filters, setFilters] = React.useState<Filters>({});

  const { user } = useAuthStore();
  const { clearIdea } = useIdeaStore();
  const { debouncedFetchIdeas } = useIdeas();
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
    debouncedFetchIdeas(filters);
    console.log("From here!");
  }, [filters]);

  // Initial fetch for ideas and categories
  React.useEffect(() => {
    console.log("It's me!");
    debouncedFetchIdeas();
    fetchCategories();
    clearIdea();
  }, []);

  return (
    <React.Fragment>
      <Box mx={{ xs: 2, sm: 6, md: 10 }}>
        <Box display="flex" gap={1}>
          <Typography variant="h5" color="secondary">
            Welcome back,
          </Typography>
          <Typography variant="h5" color="primary.dark">
            {user?.fullname.substring(0, user?.fullname.indexOf(" ") + 1)}
          </Typography>
        </Box>
        <Box display="flex" justifyContent="flex-end" width="100%" mt={3}>
          <Box display="flex" alignItems="center" gap={1}>
            {/* Filter Chip (only shows if categoryIds exist) */}
            {filters.categoryIds && (
              <Chip
                label="Filter by Category"
                onDelete={handleRemoveFilter}
                deleteIcon={<CloseIcon />}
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
                deleteIcon={<CloseIcon />}
                sx={{
                  backgroundColor: "info.main",
                  color: "common.white",
                  "& .MuiChip-deleteIcon": {
                    color: "white",
                  },
                }}
              />
            )}

            <FilterAltOutlinedIcon
              fontSize="large"
              sx={{ cursor: "pointer", mr: 3 }}
              onClick={() => setShowFilterDialog(true)}
            />
            <SortSharpIcon
              fontSize="large"
              sx={{ cursor: "pointer", mr: 3 }}
              onClick={() => setShowSortDialog(true)}
            />
            <IdeaSubmitBtn setShowDialog={setShowDialog} />
          </Box>
        </Box>
      </Box>
      <IdeaLists />
      <IdeaSubmissionDialog
        showDialog={showDialog}
        setShowDialog={setShowDialog}
        editIdea={null}
      />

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

export default StaffDashBoard;
