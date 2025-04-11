import {
  Box,
  Typography,
  Chip,
  useMediaQuery,
  alpha,
  Alert,
  useTheme,
} from "@mui/material";
import React from "react";
import { useAuthStore } from "../stores/useAuthStore";
import { useIdeaStore } from "../stores/useIdeaStore";
import { useIdeas } from "../hooks/ideas/useIdeas";
import { useCategory } from "../hooks/categories/useCategory";
import { useDepartment } from "../hooks/departments/useDepartment";
import { useDepartmentStore } from "../stores/useDepartmentsStore";
import { FilterMenu } from "../components/FilterMenu";
import IdeaLists from "../components/ideas/IdeaLists";
import { SortMenu } from "../components/SortMenu";
import { Close } from "@mui/icons-material";
import { SortFilterChip } from "../styles/customStyles";

export interface Filters {
  departmentId: number;
  categoryIds?: string;
  orderStrategy?: "mostComments" | "mostRecent" | "popular" | "mostViewed";
}

const IdeaSubmission: React.FC = () => {
  const [showDialog, setShowDialog] = React.useState<boolean>(false);
  const [filters, setFilters] = React.useState<Filters>(null);

  const { user } = useAuthStore();
  const { clearIdea } = useIdeaStore();
  const { debouncedFetchIdeas, idealist, isFetchingIdeas } = useIdeas();
  const { fetchCategories } = useCategory();
  const { fetchDepartments, fetchDepartmentById } = useDepartment();
  const { department } = useDepartmentStore();

  const theme = useTheme();

  React.useEffect(() => {
    if (filters?.departmentId) {
      fetchDepartmentById(filters?.departmentId);
    }
  }, [filters?.departmentId]);

  // Handle applying sort
  const handleSortApply = (sort: string) => {
    setFilters((prev) => ({
      ...prev,
      orderStrategy: sort as Filters["orderStrategy"],
    }));
  };

  // Handle applying filters
  const handleCategoryFilterApply = (selectedCategories: string) => {
    setFilters((prev) => ({
      ...prev,
      categoryIds: JSON.stringify(selectedCategories),
    }));
  };

  const handleDepartmentFilterApply = (departmentId: number) => {
    setFilters((prev) => ({
      ...prev,
      departmentId: departmentId,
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
  const clearFilters = () => {
    setFilters((prev) => ({
      ...prev,
      categoryIds: undefined,
      departmentId: undefined,
    }));
  };

  React.useEffect(() => {
    debouncedFetchIdeas(filters);
  }, [filters]);

  React.useEffect(() => {
    if (user?.role === "QA_COOR" && user?.departmentId) {
      setFilters((prev) => ({
        ...prev,
        departmentId: user.departmentId,
      }));
    } else {
      debouncedFetchIdeas();
    }
    fetchCategories();
    fetchDepartments();
    clearIdea();
  }, []);

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <React.Fragment>
      <Box mx={{ xs: 2, sm: 6, md: 10 }} mt={2}>
        <Typography variant="h5" fontWeight="bold">
          Idea Submissions
        </Typography>
        <Box display="flex" justifyContent="flex-end" width="100%">
          <Box display="flex" alignItems="center" gap={1}>
            <FilterMenu
              onCategoryApply={handleCategoryFilterApply}
              onDepartmentApply={handleDepartmentFilterApply}
              preselectedCategories={
                Array.isArray(filters?.categoryIds)
                  ? filters.categoryIds
                  : filters?.categoryIds
                  ? JSON.parse(filters.categoryIds)
                  : []
              }
              preslectedDepartment={
                filters?.departmentId ? filters.departmentId : null
              }
              clearFilters={clearFilters}
            />
            <SortMenu
              onApply={handleSortApply}
              preselectedSort={filters?.orderStrategy}
              clearSort={handleRemoveSort}
            />
          </Box>
        </Box>
        <Box mt={2}>
          {idealist?.length > 0 &&
            !isFetchingIdeas &&
            (filters?.departmentId ||
              filters?.categoryIds?.length > 0 ||
              filters?.orderStrategy) && (
              <Alert variant="standard" color="info" icon={false}>
                {idealist.length} ideas found
                {filters?.departmentId && (
                  <>
                    {" "}
                    from <b>{department?.name}</b> Department
                  </>
                )}
                <Box display="flex" flexWrap="wrap">
                  {(typeof filters?.categoryIds === "string"
                    ? JSON.parse(filters?.categoryIds)?.length > 0
                    : filters?.categoryIds?.length > 0) && (
                    <>
                      <br />
                      <SortFilterChip
                        sx={{ mt: 2 }}
                        label="Filter By: Category"
                        onDelete={handleRemoveFilter}
                        deleteIcon={<Close />}
                      />
                    </>
                  )}

                  {filters?.orderStrategy && (
                    <SortFilterChip
                      sx={{ mt: 2, ml: isMobile ? 0 : 1 }}
                      label={`Sort by: ${filters?.orderStrategy}`}
                      onDelete={handleRemoveSort}
                      deleteIcon={<Close />}
                    />
                  )}
                </Box>
              </Alert>
            )}
        </Box>
      </Box>

      <IdeaLists />
    </React.Fragment>
  );
};

export default IdeaSubmission;
