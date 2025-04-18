import {
  Box,
  Typography,
  Chip,
  useMediaQuery,
  alpha,
  Alert,
} from "@mui/material";
import React from "react";
import { useAuthStore } from "../../stores/useAuthStore";
import IdeaLists from "../../components/ideas/IdeaLists";
import IdeaSubmissionDialog from "../../components/ideas/IdeaSubmissionDialog";
import { useIdeas } from "../../hooks/ideas/useIdeas";
import { useCategory } from "../../hooks/categories/useCategory";
import { useIdeaStore } from "../../stores/useIdeaStore";
import IdeaSubmitBtn from "../../components/ideas/IdeaSubmitBtn";
// import { FilterDialog } from "../../components/FIlterDialog";
// import { SortDialog } from "../../components/SortDialog";
// import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
// import SortSharpIcon from "@mui/icons-material/SortSharp";
import CloseIcon from "@mui/icons-material/Close";
import { useDepartment } from "../../hooks/departments/useDepartment";
import { FilterMenu } from "../../components/FilterMenu";
import theme from "../../theme/theme";
import { SortMenu } from "../../components/SortMenu";
import { useDepartmentStore } from "../../stores/useDepartmentsStore";
import { SortFilterChip } from "../../styles/customStyles";
import WelcomeDialog from "../common/WelcomeDialog";

export interface Filters {
  departmentId: number;
  categoryIds?: string;
  orderStrategy?: "mostComments" | "mostRecent" | "popular" | "mostViewed";
}

const StaffDashBoard: React.FC = () => {
  const [showDialog, setShowDialog] = React.useState<boolean>(false);
  const [filters, setFilters] = React.useState<Filters>(null);

  const { user } = useAuthStore();
  const { clearIdea } = useIdeaStore();
  const { debouncedFetchIdeas, idealist, isFetchingIdeas } = useIdeas();
  const { fetchCategories } = useCategory();

  const { fetchDepartments, fetchDepartmentById } = useDepartment();

  const { department } = useDepartmentStore();

  //Welcome Message
  const [openDialog, setOpenDialog] = React.useState(false);

  React.useEffect(() => {
    if (user && !sessionStorage.getItem("welcome")) {
      setOpenDialog(true);
      let welcome = {
        isShown: true,
        lastLogin: user?.lastLogin,
      };
      sessionStorage.setItem("welcome", JSON.stringify(welcome));
    }
  }, [user]);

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

  React.useEffect(() => {
    debouncedFetchIdeas(filters);
    console.log("From here!");
  }, [filters]);

  const clearFilters = () => {
    setFilters((prev) => ({
      ...prev,
      categoryIds: undefined,
      departmentId: undefined,
    }));
  };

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
            {/* <SortSharpIcon
              fontSize="large"
              sx={{ cursor: "pointer", mr: 3 }}
              onClick={() => setShowSortDialog(true)}
            /> */}
          </Box>
        </Box>{" "}
        {/* <Box mt={2} display="flex" gap={2}> */}
        {/* Filter & Sort Chip (only shows if categoryIds exist) */}
        {/* {filters?.categoryIds?.length > 0 && (
            <Chip
              label="Filter By: Category"
              onDelete={handleRemoveFilter}
              deleteIcon={<CloseIcon />}
              sx={{
                backgroundColor: alpha(theme.palette.secondary.light, 0.2),
                color: theme.palette.secondary.dark,
                "& .MuiChip-deleteIcon": {
                  color: "secondary.main",
                },
              }}
            />
          )} */}
        {/* {filters?.departmentId && (
            <Chip
              label="Filter By: Department"
              onDelete={handleRemoveFilter}
              deleteIcon={<CloseIcon />}
              sx={{
                backgroundColor: alpha(theme.palette.secondary.light, 0.2),
                color: theme.palette.secondary.dark,
                "& .MuiChip-deleteIcon": {
                  color: "secondary.main",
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
                backgroundColor: alpha(theme.palette.secondary.light, 0.2),
                color: theme.palette.secondary.dark,
                "& .MuiChip-deleteIcon": {
                  color: "secondary.main",
                },
              }}
            />
          )} */}
        {/* </Box> */}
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
                        deleteIcon={<CloseIcon />}
                      />
                    </>
                  )}

                  {filters?.orderStrategy && (
                    <SortFilterChip
                      sx={{ mt: 2, ml: isMobile ? 0 : 1 }}
                      label={`Sort by: ${filters?.orderStrategy}`}
                      onDelete={handleRemoveSort}
                      deleteIcon={<CloseIcon />}
                    />
                  )}
                </Box>
              </Alert>
            )}
        </Box>
      </Box>

      <IdeaLists />
      <IdeaSubmissionDialog
        showDialog={showDialog}
        onClose={() => setShowDialog(false)}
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
      <WelcomeDialog
        onClose={() => setOpenDialog(false)}
        open={openDialog}
        user={user}
      />
    </React.Fragment>
  );
};

export default StaffDashBoard;
