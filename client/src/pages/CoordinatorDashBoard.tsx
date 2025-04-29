import React, { useMemo } from "react";
import {
  Box,
  Skeleton,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { useAuthStore } from "../stores/useAuthStore";
import WelcomeDialog from "./common/WelcomeDialog";
import DashboardCard from "../components/utils/DashboardCard";
import Groups2RoundedIcon from "@mui/icons-material/Groups2Rounded";
import DomainIcon from "@mui/icons-material/Domain";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import BasicPie from "../components/charts/PieChart";
import { DashboardPaperCard } from "../styles/customStyles";
import useCoorReport from "../hooks/reports/coordinator/useCoorReport";
import LineChart from "../components/charts/LineChart";
import RecentIdeas from "../components/ideas/RecentIdeas";
import StaffContributionReport from "./coordinator/StaffContributionReport";
import CoorDashboardCard from "../components/utils/CoorDashboardCard";

const CoordinatorDashBoard = () => {
  const { user } = useAuthStore();
  const theme = useTheme();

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
  const {
    loading,
    totalIdeas,
    recentIdeas,
    totalStaffs,
    totalComments,
    categoryPieData,
    contributeData,
    staffContributions,
    getStaffContributions,
  } = useCoorReport();

  React.useEffect(() => {
    getStaffContributions();
  }, []);

  const terms =
    contributeData?.byAcademicYear?.map((year) => ({
      label: year.academicYear,
      value: year.academicYear,
    })) || [];

  const getDatasetForTerm = (termValue: string) => {
    const academicYearData = contributeData?.byAcademicYear?.find(
      (year) => year.academicYear === termValue
    );

    if (!academicYearData?.dailyData) return [];

    return [...academicYearData.dailyData]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map((item) => ({
        date: new Date(item.date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        ideas: item.ideas,
        comments: item.comments,
      }));
  };

  const handleTermChange = (termValue: string) => {
    const academicYearId = parseInt(termValue, 10);
    getStaffContributions(academicYearId);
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
      <WelcomeDialog
        onClose={() => setOpenDialog(false)}
        open={openDialog}
        user={user}
      />

      <Grid container spacing={3}>
        <Grid item xs={12} sm={4} md={4} lg={2}>
          <CoorDashboardCard
            isTermCard={false}
            icon={Groups2RoundedIcon}
            value={totalStaffs}
            label="Total Staffs"
            color={theme.palette.info.light}
            loading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={4} md={4} lg={2}>
          <CoorDashboardCard
            isTermCard={false}
            icon={DomainIcon}
            value={totalIdeas}
            label="Total Ideas"
            color={theme.palette.success.light}
            loading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={4} md={4} lg={2}>
          <CoorDashboardCard
            isTermCard={false}
            icon={EventAvailableIcon}
            value={totalComments}
            label="Total Comments"
            color={theme.palette.warning.light}
            loading={loading}
          />
        </Grid>

        {/* Charts section */}
        <Grid item xs={12} sm={12} md={6} lg={6}>
          {loading ? (
            <Grid container rowSpacing={1} columnSpacing={2}>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <Skeleton
                  sx={{ borderRadius: 4, height: "400px", width: "100%" }}
                />
              </Grid>
            </Grid>
          ) : (
            <Grid container rowSpacing={1} columnSpacing={1}>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <DashboardPaperCard>
                  <BasicPie
                    data={categoryPieData != null && categoryPieData}
                    title="Categories Usage (%)"
                  />
                </DashboardPaperCard>
              </Grid>
            </Grid>
          )}
        </Grid>
        <Grid item xs={12} sm={12} md={6} lg={6}>
          {loading ? (
            <Skeleton
              sx={{ borderRadius: 4, height: "400px", width: "100%" }}
            />
          ) : (
            <DashboardPaperCard>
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
          <Grid item xs={12} sm={12} md={12} lg={6}>
            <Skeleton
              sx={{ borderRadius: 4, height: "400px", width: "100%" }}
            />
          </Grid>
        ) : (
          <Grid item xs={12} sm={12} md={12} lg={6}>
            <DashboardPaperCard>
              <RecentIdeas ideas={recentIdeas} loading={loading} />
            </DashboardPaperCard>
          </Grid>
        )}

        <Grid item xs={12} sm={12} md={12} lg={12}>
          <StaffContributionReport
            academicYears={staffContributions || []}
            loading={loading}
          />
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default CoordinatorDashBoard;
