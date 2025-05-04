import React from "react";

import { Box, Skeleton, Typography, useTheme } from "@mui/material";
import Grid from "@mui/material/Grid";
import { useAuthStore } from "../stores/useAuthStore";
import DashboardCard from "../components/utils/DashboardCard";
import Groups2RoundedIcon from "@mui/icons-material/Groups2Rounded";
import DomainIcon from "@mui/icons-material/Domain";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

import { formatDateToDDMMYY } from "../utils/helperFunctions";
import BasicPie from "../components/charts/PieChart";
import useAdminReport from "../hooks/reports/admin/useAdminReport";
import { DashboardPaperCard } from "../styles/customStyles";
import WelcomeDialog from "./common/WelcomeDialog";
import ProgressBar from "../components/charts/ProgressBar";

const AdminDashBoard = () => {
  const theme = useTheme();

  const {
    loading,
    depPieData,
    browserPieData,
    totalStaff,
    totalDeps,
    activeTerm,
    mostViewedLoading,
    mostViewedData,
  } = useAdminReport();

  const { user } = useAuthStore();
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

  let dateRangeLabel =
    activeTerm?.startDate && activeTerm?.finalDate
      ? `${formatDateToDDMMYY(activeTerm.startDate)} - ${formatDateToDDMMYY(
          activeTerm.finalDate
        )}`
      : "No Active Term";

  return (
    <React.Fragment>
      <Box display="flex" gap={1} mb={2}>
        <Typography variant="h5" color="secondary">
          Welcome back,
        </Typography>
        <Typography variant="h5" color="primary.dark">
          Admin
        </Typography>
      </Box>

      <Grid container rowSpacing={1} columnSpacing={1}>
        <Grid item xs={12} sm={4} md={3} mt={1}>
          <DashboardCard
            isTermCard={false}
            icon={Groups2RoundedIcon}
            value={totalStaff}
            label="Staffs"
            color={theme.palette.info.light}
            loading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={4} md={3} mt={1}>
          <DashboardCard
            isTermCard={false}
            icon={DomainIcon}
            value={totalDeps}
            label="Departments"
            color={theme.palette.success.light}
            loading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={4} md={6} mt={1}>
          <DashboardCard
            isTermCard={true}
            icon={EventAvailableIcon}
            value={dateRangeLabel}
            label={activeTerm?.academicYear ?? "Academic Term"}
            color={theme.palette.warning.light}
            loading={loading}
          />
        </Grid>
      </Grid>

      <Grid container rowSpacing={1} columnSpacing={1} mt={2}>
        {mostViewedLoading ? (
          <Grid item xs={12}>
            <ProgressBar loading={mostViewedLoading} data={[]} />
          </Grid>
        ) : (
          <Grid item xs={12}>
            <ProgressBar loading={mostViewedLoading} data={mostViewedData} />
          </Grid>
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
                data={depPieData != null && depPieData}
                title="Staff Distribution by Department (%)"
              />
            </DashboardPaperCard>
          </Grid>
          <Grid item xs={12} sm={6}>
            <DashboardPaperCard>
              <BasicPie
                data={browserPieData != null && browserPieData}
                title="Browser Usage Share (%)"
              />
            </DashboardPaperCard>
          </Grid>
        </Grid>
      )}

      <WelcomeDialog
        onClose={() => setOpenDialog(false)}
        open={openDialog}
        user={user}
      />
    </React.Fragment>
  );
};

export default AdminDashBoard;
