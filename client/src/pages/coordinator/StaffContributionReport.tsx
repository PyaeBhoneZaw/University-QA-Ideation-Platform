import React, { useMemo, useState } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
  Avatar,
  Typography,
  IconButton,
  useMediaQuery,
  useTheme,
  Stack,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import {
  ArrowDownward,
  ArrowUpward,
  Sort,
  Visibility,
} from "@mui/icons-material";
import {
  CustomTableCell,
  BodyTableCell,
  EngagementChip,
  CategoryChip,
  DashboardPaperCard,
} from "../../styles/customStyles";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import SkeletonTable from "../../components/utils/SkeletonTable";
import { formatDate } from "../../utils/dateUtils";
import { reportContributionStaff } from "../../types/user";

interface StaffContributionReportProps {
  staffs: reportContributionStaff[];
  staffLoading: boolean;
}

const StaffContributionReport: React.FC<StaffContributionReportProps> = ({
  staffs = [],
  staffLoading = false,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [sortConfig, setSortConfig] = useState<{
    field: "name" | "email" | "contributionPercentage";
    direction: "asc" | "desc";
  }>({
    field: "name",
    direction: "asc",
  });

  // Pagination
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(staffs?.length / itemsPerPage);

  const [filter, setFilter] = useState("Term-1");

  const sortedReport = useMemo(() => {
    if (!Array.isArray(staffs)) return [];
    return [...staffs].sort((a, b) => {
      let valueA: any, valueB: any;

      if (sortConfig.field === "name") {
        valueA = a.name.toLowerCase().trim();
        valueB = b.name.toLowerCase().trim();
      } else if (sortConfig.field === "email") {
        valueA = a.email.toLowerCase().trim();
        valueB = b.email.toLowerCase().trim();
      } else if (sortConfig.field === "contributionPercentage") {
        valueA = a.contributionPercentage;
        valueB = b.contributionPercentage;
      } else {
        return 0;
      }

      if (valueA < valueB) return sortConfig.direction === "asc" ? -1 : 1;
      if (valueA > valueB) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [staffs, sortConfig]);

  const paginatedReports = useMemo(() => {
    return sortedReport.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [sortedReport, currentPage, itemsPerPage]);

  // Custom Sort Icon
  const CustomSortIcon = ({
    active,
    direction,
  }: {
    active: boolean;
    direction: "asc" | "desc";
  }) => {
    if (!active) return <ArrowDownward sx={{ fontSize: 18, color: "gray" }} />;
    return direction === "asc" ? (
      <ArrowUpward sx={{ fontSize: 18, color: "primary.dark" }} />
    ) : (
      <ArrowDownward sx={{ fontSize: 18, color: "primary.dark" }} />
    );
  };

  const handleSort = (field: "name" | "email" | "contributionPercentage") => {
    setSortConfig((prev) => ({
      field,
      direction:
        prev.field === field && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <DashboardPaperCard sx={{ p: 3, mt: 2 }}>
      {/* Title and Filters */}
      <Box sx={{ mb: 2 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: isMobile ? "center" : "space-between",
            alignItems: isMobile ? "flex-start" : "center",
            gap: isMobile ? 2 : 0,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Idea Contribution Report
          </Typography>

          <Box>
            <FormControl size="small">
              <InputLabel
                sx={{ color: theme.palette.grey[400] }}
                color="secondary"
                id="filter-label"
              >
                Filter
              </InputLabel>
              <Select
                labelId="filter-label"
                color="secondary"
                value={filter}
                onChange={(e) => setFilter(e.target.value as string)}
                label="Filter"
              >
                <MenuItem value="Term-1">Term-1</MenuItem>
                <MenuItem value="Term-2">Term-2</MenuItem>
                <MenuItem value="Terms-3">Term-3</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>
      </Box>

      {staffLoading ? (
        <SkeletonTable rows={5} columns={6} />
      ) : (
        <>
          <TableContainer
            component={Paper}
            sx={{ marginTop: 2, boxShadow: 1, borderRadius: 2 }}
          >
            <Table stickyHeader size="small" sx={{ minWidth: 1024 }}>
              <TableHead>
                <TableRow>
                  <CustomTableCell sx={{ minWidth: 200 }}>
                    <TableSortLabel
                      active={sortConfig.field === "name"}
                      direction={sortConfig.direction}
                      onClick={() => handleSort("name")}
                      IconComponent={() => (
                        <CustomSortIcon
                          active={sortConfig.field === "name"}
                          direction={sortConfig.direction}
                        />
                      )}
                      sx={{
                        ".MuiTableSortLabel-icon": {
                          color: `${theme.palette.primary.dark} !important`,
                        },
                        "&:hover": {
                          color: "primary.dark",
                        },
                      }}
                    >
                      <Typography>Name</Typography>
                    </TableSortLabel>
                  </CustomTableCell>

                  <CustomTableCell sx={{ minWidth: 140 }}>
                    <TableSortLabel
                      active={sortConfig.field === "email"}
                      direction={sortConfig.direction}
                      onClick={() => handleSort("email")}
                      sx={{
                        ".MuiTableSortLabel-icon": {
                          color: `${theme.palette.primary.dark} !important`,
                        },
                        "&:hover": {
                          color: "primary.dark",
                        },
                      }}
                      IconComponent={() => (
                        <CustomSortIcon
                          active={sortConfig.field === "email"}
                          direction={sortConfig.direction}
                        />
                      )}
                    >
                      <Typography>Email</Typography>
                    </TableSortLabel>
                  </CustomTableCell>

                  <CustomTableCell sx={{ minWidth: 50 }}>
                    <Typography>Ideas</Typography>
                  </CustomTableCell>

                  <CustomTableCell sx={{ minWidth: 100 }}>
                    <Typography>Comments</Typography>
                  </CustomTableCell>

                  <CustomTableCell sx={{ minWidth: 80 }}>
                    <TableSortLabel
                      active={sortConfig.field === "contributionPercentage"}
                      direction={sortConfig.direction}
                      onClick={() => handleSort("contributionPercentage")}
                      IconComponent={() => (
                        <CustomSortIcon
                          active={sortConfig.field === "contributionPercentage"}
                          direction={sortConfig.direction}
                        />
                      )}
                      sx={{
                        ".MuiTableSortLabel-icon": {
                          color: `${theme.palette.primary.dark} !important`,
                        },
                        "&:hover": {
                          color: "primary.dark",
                        },
                      }}
                    >
                      <Typography>Contribution %</Typography>
                    </TableSortLabel>
                  </CustomTableCell>
                  <CustomTableCell align="center" sx={{ minWidth: 100 }}>
                    <Typography>Last Online</Typography>
                  </CustomTableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {paginatedReports.map((staff) => (
                  <TableRow key={staff.id}>
                    <BodyTableCell>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Typography>{staff.name}</Typography>
                      </Stack>
                    </BodyTableCell>
                    <BodyTableCell>{staff.email}</BodyTableCell>
                    <BodyTableCell align="center">
                      {staff.ideaCount}
                    </BodyTableCell>
                    <BodyTableCell align="center">
                      {staff.commentCount}
                    </BodyTableCell>
                    <BodyTableCell align="center">
                      <EngagementChip
                        label={`${Math.round(staff.contributionPercentage)}%`}
                        size="small"
                      />
                    </BodyTableCell>
                    <BodyTableCell align="center">
                      <Typography variant="body2">
                        {formatDate(staff.lastLogin)}
                      </Typography>
                    </BodyTableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Stack spacing={4} alignItems="center" sx={{ mt: 3 }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={(_, page) => setCurrentPage(page)}
              variant="outlined"
              shape="rounded"
            />
          </Stack>
        </>
      )}
    </DashboardPaperCard>
  );
};

export default StaffContributionReport;
