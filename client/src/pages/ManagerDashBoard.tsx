import React, { useState, useEffect } from "react";
import {
  Grid,
  Box,
  Typography,
  Paper,
  useTheme,
  Tabs,
  useMediaQuery,
  Tab,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import CategoryIcon from "@mui/icons-material/Category";
import ForumIcon from "@mui/icons-material/Forum";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";

import EventIcon from "@mui/icons-material/Event";
import DepartmentIcon from "@mui/icons-material/Business";
import {
  Dashboard,
  FormatListBulleted as ListIcon,
  Report as ReportIcon,
  Analytics as AnalyticsIcon,
} from "@mui/icons-material";
import PendingIcon from "@mui/icons-material/Pending";
import DashboardCard from "../components/utils/DashboardCard";
import { useAuthStore } from "../stores/useAuthStore";
import TabPanel from "../components/utils/TabPanel";
import { DashboardPaperCard } from "../styles/customStyles";
import IdeaListings from "./manager/IdeaListings";
import IdeaListingFilter from "./manager/IdeaListingFilter";
import ReportedIdeaListings from "./manager/ReportedIdeaListings";
import { useDepartmentStore } from "../stores/useDepartmentsStore";
import { useCategoryStore } from "../stores/useCategoriesStore";
import { useManagerReport } from "../hooks/reports/manager/useManagerReport";
import useReportedIdeas from "../hooks/ideas/useReportedIdeas";
import { useDepartment } from "../hooks/departments/useDepartment";
import WelcomeDialog from "./common/WelcomeDialog";

// Mock data
const dashboardData = {
  totalIdeas: 127,
  totalDepartments: 8,
  activeIdeas: 95,
  totalCategories: 14,
  totalComments: 342,
  ideasWithoutComments: 15,
  pendingReview: 12,
  anonymousIdeas: 28,
  closureDate: "31st Mar 2025",
  downloadStats: {
    available: true,
    lastDownload: "15th Mar 2025",
  },
};

const ManagerDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [tabValue, setTabValue] = useState(0);

  const { user } = useAuthStore();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { departments } = useDepartmentStore();
  const { categories } = useCategoryStore();
  const {
    exportIdeas,
    exportInProgress,
    ideaListLoading,
    filteredIdeas, // Use filteredIdeas instead
    filters,
    setFilterValue,
    resetFilters,
  } = useManagerReport();

  const { fetchDepartments } = useDepartment();
  const { reports, reportsloading, fetchReportedIdeas } = useReportedIdeas();

  const [openDialog, setOpenDialog] = React.useState(false);

  React.useEffect(() => {
    if (user && !sessionStorage.getItem("welcome_shown")) {
      setOpenDialog(true);
      sessionStorage.setItem("welcome_shown", "true");
    }
  }, [user]);

  const pendingReportCount = reports.filter(
    (report) => report.status.toLowerCase() === "pending"
  ).length;

  useEffect(() => {
    fetchReportedIdeas();
    fetchDepartments();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  // Handler for filter changes from the IdeaListingFilter component
  const handleFilterChange = (newFilters) => {
    // This function is now optional since filters are managed in the hook
    console.log("Filters changed:", newFilters);
  };

  return (
    <React.Fragment>
      <Box display="flex" gap={1} mb={3} mt={2}>
        <Typography variant={"h5"} color="secondary">
          Welcome back,
        </Typography>
        <Typography variant={"h5"} color="primary.dark">
          {user?.fullname.substring(0, user?.fullname.indexOf(" ") + 1)}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Ideas Statistics */}
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={ForumIcon}
            value={dashboardData.totalIdeas}
            label="Total Ideas Submitted"
            color={theme.palette.primary.dark}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={DepartmentIcon}
            value={dashboardData.totalDepartments}
            label="Active Departments"
            color={theme.palette.secondary.main}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={CategoryIcon}
            value={dashboardData.totalCategories}
            label="Categories"
            color={theme.palette.info.main}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={ThumbUpIcon}
            value={dashboardData.ideasWithoutComments}
            label="Ideas without comments"
            color={theme.palette.success.main}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        {/* More Specific QA Manager Data */}
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={PersonIcon}
            value={dashboardData.anonymousIdeas}
            label="Anonymous Ideas"
            color={theme.palette.warning.main}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={PendingIcon}
            value={dashboardData.pendingReview}
            label="Pending Review"
            color={theme.palette.error.main}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={EventIcon}
            value={dashboardData.closureDate}
            label="Closure Date"
            color={theme.palette.info.dark}
            isTermCard={true}
            loading={loading}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={EventIcon}
            value={dashboardData.closureDate}
            label="Final Closure Date"
            color={theme.palette.success.dark}
            isTermCard={true}
            loading={loading}
          />
        </Grid>
      </Grid>
      {/* Tabs Navigation */}
      <DashboardPaperCard sx={{ my: 4 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant={isMobile ? "fullWidth" : "standard"}
          aria-label="qa manager dashboard tabs"
          sx={{ borderBottom: 1, borderColor: "divider" }}
          textColor="secondary"
          indicatorColor="secondary"
        >
          <Tab
            icon={<ListIcon />}
            label="Idea Listings"
            iconPosition="start"
            color="secondary"
            sx={{
              color: tabValue === 0 ? "secondary.main" : "gray",
              "&.Mui-selected": {
                color: "secondary.main",
              },
            }}
          />
          <Tab
            icon={<ReportIcon />}
            label={`Reported Ideas ${
              pendingReportCount > 0 ? `(${pendingReportCount})` : ""
            }`}
            iconPosition="start"
            sx={{
              "& .MuiTab-iconWrapper": {
                color: pendingReportCount > 0 ? "error.main" : "inherit",
              },
              color: tabValue === 1 ? "secondary.main" : "gray",
              "&.Mui-selected": {
                color: "secondary.main",
              },
            }}
          />
          <Tab
            icon={<AnalyticsIcon />}
            label="Analytics"
            iconPosition="start"
            sx={{
              color: tabValue === 3 ? "secondary.main" : "gray",
              "&.Mui-selected": {
                color: "secondary.main",
              },
            }}
          />
        </Tabs>
      </DashboardPaperCard>

      {/* Tab Panels */}
      <TabPanel value={tabValue} index={0}>
        <IdeaListingFilter
          downloadLoading={exportInProgress}
          departments={departments}
          categories={categories}
          onFilterChange={handleFilterChange}
          onDownload={exportIdeas}
          filters={filters}
          setFilterValue={setFilterValue}
          resetFilters={resetFilters}
        />
        <IdeaListings
          loading={ideaListLoading}
          ideas={filteredIdeas}
          categoryFilter={filters?.categoryName}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <ReportedIdeaListings
          fetchReportedIdeas={fetchReportedIdeas}
          reports={reports}
          reportsloading={reportsloading}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h5" component="h2" sx={{ mb: 3 }}>
            Data Analytics
          </Typography>
        </Paper>
      </TabPanel>
      <WelcomeDialog
        onClose={() => setOpenDialog(false)}
        open={openDialog}
        user={user}
      />
    </React.Fragment>
  );
};

export default ManagerDashboard;
