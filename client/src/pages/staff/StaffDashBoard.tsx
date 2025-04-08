import { Box, Typography, Chip, useMediaQuery } from "@mui/material";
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
import { useDepartment } from "../../hooks/departments/useDepartment";
import { FilterMenu } from "../../components/FilterMenu";
import theme from "../../theme/theme";
import { SortMenu } from "../../components/SortMenu";

export interface Filters {
  departmentIds: number;
  categoryIds?: number[];
  orderStrategy?: "mostComments" | "mostRecent" | "popular" | "mostViewed";
}

const StaffDashBoard: React.FC = () => {
  const [showDialog, setShowDialog] = React.useState<boolean>(false);
  const [showFilterDialog, setShowFilterDialog] =
    React.useState<boolean>(false);
  const [showSortDialog, setShowSortDialog] = React.useState<boolean>(false);
  const [filters, setFilters] = React.useState<Filters>(null);

  const { user } = useAuthStore();
  const { clearIdea } = useIdeaStore();
  const { debouncedFetchIdeas } = useIdeas();
  const { fetchCategories } = useCategory();
  const { fetchDepartments } = useDepartment();

  // Handle applying sort
  const handleSortApply = (sort: string) => {
    setFilters((prev) => ({
      ...prev,
      orderStrategy: sort as Filters["orderStrategy"],
    }));
  };

  // Handle applying filters
  const handleCategoryFilterApply = (selectedCategories: number[]) => {
    setFilters((prev) => ({
      ...prev,
      categoryIds: selectedCategories,
    }));
  };

  const handleDepartmentFilterApply = (departmentIds: number) => {
    setFilters((prev) => ({
      ...prev,
      departmentIds: departmentIds,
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

  React.useEffect(() => {
    debouncedFetchIdeas(filters);
    console.log("From here!");
  }, [filters]);

  React.useEffect(() => {
    console.log("It's me!");
    debouncedFetchIdeas();
    fetchCategories();
    fetchDepartments();
    clearIdea();
  }, []);

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <React.Fragment>
      <Box mx={{ xs: 2, sm: 6, md: 10 }} mt={2}>
        <Box
          display="flex"
          flexDirection={isMobile ? "column" : "row"}
          justifyContent={isMobile ? "flex-start" : "space-between"}
          alignItems={isMobile ? "start" : "center"}
          gap={isMobile ? 2 : 0}
        >
          <Box display="flex" gap={1}>
            <Typography variant="h5" color="secondary">
              Welcome back,
            </Typography>
            <Typography variant="h5" color="primary.dark">
              {user?.fullname.substring(0, user?.fullname.indexOf(" ") + 1)}
            </Typography>
          </Box>{" "}
          <IdeaSubmitBtn setShowDialog={setShowDialog} />
        </Box>

        <Box display="flex" justifyContent="flex-end" width="100%" mt={2}>
          <Box display="flex" alignItems="center" gap={1}>
            {/* Filter Chip (only shows if categoryIds exist) */}
            {/* {filters?.categoryIds?.length > 0 && (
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
            )} */}
            {/* Sort Chip (only shows if orderStrategy exists) */}
            {/* {filters?.orderStrategy && (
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
            )} */}

            <FilterMenu
              onCategoryApply={handleCategoryFilterApply}
              onDepartmentApply={handleDepartmentFilterApply}
              preselectedCategories={
                filters?.categoryIds ? filters?.categoryIds : []
              }
              preslectedDepartment={
                filters?.departmentIds ? filters.departmentIds : null
              }
              filters={filters}
            />
            <SortMenu
              onApply={handleSortApply}
              preselectedSort={filters?.orderStrategy}
            />
            {/* <SortSharpIcon
              fontSize="large"
              sx={{ cursor: "pointer", mr: 3 }}
              onClick={() => setShowSortDialog(true)}
            /> */}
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
      {/* <FilterDialog
        open={showFilterDialog}
        onClose={() => setShowFilterDialog(false)}
        categoryApply={handleCategoryFilterApply}
        departmentApply={handleDepartmentFilterApply}
        preselectedCategories={
          filters.categoryIds ? JSON.parse(filters.categoryIds) : []
        }
        selectedDepartment={!!filters.departmentId && filters.departmentId}
      /> */}

      {/* <SortDialog
        open={showSortDialog}
        onClose={() => setShowSortDialog(false)}
        onApply={handleSortApply}
        preselectedSort={filters?.orderStrategy}
      /> */}
    </React.Fragment>
  );
};

export default StaffDashBoard;
