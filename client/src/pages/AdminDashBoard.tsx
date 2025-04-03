import React from "react";

import {
  Box,
  Skeleton,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { useAuthStore } from "../stores/useAuthStore";
import DashboardCard from "../components/utils/DashboardCard";
import Groups2RoundedIcon from "@mui/icons-material/Groups2Rounded";
import DomainIcon from "@mui/icons-material/Domain";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

import { formatDateRangeSuper } from "../utils/helperFunctions";
import BasicPie from "../components/charts/PieChart";
import useAdminReport from "../hooks/reports/admin/useAdminReport";
import { DashboardPaperCard } from "../styles/customStyles";

const AdminDashBoard = () => {
  const { user } = useAuthStore();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const {
    loading,
    depPieData,
    browserPieData,
    totalStaff,
    totalDeps,
    activeTerm,
  } = useAdminReport();

  return (
    <React.Fragment>
      <Box display="flex" gap={1} mb={3} mt={2}>
        <Typography variant="h5" color="secondary">
          Welcome back,
        </Typography>
        <Typography variant="h5" color="primary.dark">
          {user?.fullname}
        </Typography>
      </Box>

      <Grid container rowSpacing={1} columnSpacing={1}>
        <Grid item xs={12} sm={4} md={3}>
          <DashboardCard
            isTermCard={false}
            icon={Groups2RoundedIcon}
            value={totalStaff}
            label="Staffs"
            color={theme.palette.info.light}
            loading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={4} md={3}>
          <DashboardCard
            isTermCard={false}
            icon={DomainIcon}
            value={totalDeps}
            label="Departments"
            color={theme.palette.success.light}
            loading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={4} md={6}>
          <DashboardCard
            isTermCard={true}
            icon={EventAvailableIcon}
            value={formatDateRangeSuper(activeTerm != null && activeTerm)}
            label={activeTerm?.academicYear}
            color={theme.palette.warning.light}
            loading={loading}
          />
        </Grid>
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
    </React.Fragment>
  );
};

export default AdminDashBoard;
