import React, { useState, useEffect } from "react";
import {
  Grid,
  Box,
  Typography,
  useTheme,
  Tabs,
  useMediaQuery,
  Tab,
  Skeleton,
} from "@mui/material";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import CategoryIcon from "@mui/icons-material/Category";
import ForumIcon from "@mui/icons-material/Forum";
import CommentsDisabledIcon from "@mui/icons-material/CommentsDisabled";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";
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
import BasicPie from "../components/charts/PieChart";
import DepartmentContribution from "./manager/DepartmentContribution";
import LineChart from "../components/charts/LineChart";
import { useCategory } from "../hooks/categories/useCategory";
import { formatDateToDDMMYY } from "../utils/helperFunctions";
import useAcademicYears from "../hooks/academic-years/useAcademicYears";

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
    filteredIdeas,
    filters,
    setFilterValue,
    resetFilters,
    totalIdeas,
    activeDepartments,
    reportCategories,
    ideasWithoutComments,
    anonymousIdeas,
    anonymousComments,
    pendingReviewIdeas,
    closureDate,
    finalClosureDate,
    categoryPieData,
    departmentPieData,
    departmentContribution,
    contributionTrend,
    fetchIdeaListings,
    getAllManagerStats,
    getContributionTrend,
  } = useManagerReport();
  const { reports, reportsloading, fetchReportedIdeas } = useReportedIdeas();
  const { fetchDepartments } = useDepartment();
  const { fetchCategories } = useCategory();
  const { terms: academicYears, refreshAcademicYears } = useAcademicYears();
  const [openDialog, setOpenDialog] = React.useState(false);
  const [terms, setTerms] = useState<{ label: string; value: string }[]>([]);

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

  const pendingReportCount = reports.filter(
    (report) => report.status.toLowerCase() === "pending"
  ).length;

  React.useEffect(() => {
    if (academicYears.length > 0) {
      const formattedTerms = academicYears.map((year) => ({
        label: year.academicYear,
        value: year.id.toString(),
      }));
      setTerms(formattedTerms);
    }
  }, [academicYears]);

  useEffect(() => {
    getAllManagerStats();
    getContributionTrend();
    fetchCategories();
    fetchIdeaListings();
    fetchReportedIdeas();
    fetchDepartments();
    refreshAcademicYears();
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

  const handleFilterChange = (newFilters) => {
    console.log("Filters changed:", newFilters);
  };

  const handleTermChange = (termValue: string) => {
    const academicYearId = parseInt(termValue, 10);
    getContributionTrend(academicYearId);
  };

  const getDatasetForTerm = () => {
    return contributionTrend.map((item) => ({
      date: new Date(item.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      ideas: item.ideaCount,
      comments: item.commentCount,
    }));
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
            value={totalIdeas}
            label="Total Ideas Submitted"
            color={theme.palette.primary.dark}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={DepartmentIcon}
            value={activeDepartments}
            label="Active Departments"
            color={theme.palette.secondary.main}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={CategoryIcon}
            value={reportCategories}
            label="Categories"
            color={theme.palette.info.main}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={CommentsDisabledIcon}
            value={ideasWithoutComments}
            label="Ideas without comments"
            color={theme.palette.success.main}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        {/* More Specific QA Manager Data */}
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={VisibilityOffIcon}
            value={anonymousIdeas}
            label="Anonymous Ideas"
            color={theme.palette.warning.main}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={ContactSupportIcon}
            value={anonymousComments}
            label="Anonymous Comments"
            color={theme.palette.info.light}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={PendingIcon}
            value={pendingReviewIdeas}
            label="Pending Review"
            color={theme.palette.error.main}
            isTermCard={false}
            loading={loading}
          />
        </Grid>

        {/* <Grid item xs={12} sm={6} md={4} lg={3}>
          <DashboardCard
            icon={EventIcon}
            value={formatDateToDDMMYY(closureDate)}
            label="Closure Date"
            color={theme.palette.info.dark}
            isTermCard={true}
            loading={loading}
          />
        </Grid> */}

        <Grid item xs={12} sm={6} md={8} lg={3}>
          <DashboardCard
            icon={EventIcon}
            value={
              finalClosureDate ? formatDateToDDMMYY(finalClosureDate) : "N/A"
            }
            label="Final Closure Date"
            color={theme.palette.success.dark}
            isTermCard={true}
            loading={loading}
          />
        </Grid>
      </Grid>
      <Grid item xs={12} sm={12} md={6} lg={6}>
        {loading ? (
          <Skeleton sx={{ borderRadius: 4, height: "400px", width: "100%" }} />
        ) : (
          <DashboardPaperCard sx={{ mt: 2 }}>
            {terms.length > 0 ? (
              <LineChart
                title="Contribution Trends"
                terms={terms}
                getDatasetForTerm={getDatasetForTerm}
                series={[
                  { dataKey: "ideas", label: "Ideas" },
                  { dataKey: "comments", label: "Comments" },
                ]}
                xAxis={{
                  dataKey: "date",
                }}
                height={400}
                colors={["#d9534f", "#4a6fa5"]}
                onTermChange={handleTermChange}
              />
            ) : (
              <Typography variant="body1" color="textSecondary" sx={{ p: 2 }}>
                No contribution trend data available
              </Typography>
            )}
          </DashboardPaperCard>
        )}
      </Grid>
      {loading ? (
        <Grid container rowSpacing={1} columnSpacing={2}>
          <Grid item xs={12} sm={6}>
            <Skeleton
              sx={{ borderRadius: 4, height: "400px", width: "100%" }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Skeleton
              sx={{ borderRadius: 4, height: "400px", width: "100%" }}
            />
          </Grid>
        </Grid>
      ) : (
        <Grid container rowSpacing={1} columnSpacing={1} mt={2}>
          <Grid item xs={12} sm={6}>
            <DashboardPaperCard>
              <BasicPie
                data={categoryPieData != null && categoryPieData}
                title="Categories Usage (%)"
              />
            </DashboardPaperCard>
          </Grid>
          <Grid item xs={12} sm={6}>
            <DashboardPaperCard>
              <BasicPie
                data={departmentPieData != null && departmentPieData}
                title="Departmental Idea Contributions (%)"
              />
            </DashboardPaperCard>
          </Grid>
        </Grid>
      )}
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
            label="Departments"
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
        <DepartmentContribution
          data={departmentContribution}
          loading={loading}
        />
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
