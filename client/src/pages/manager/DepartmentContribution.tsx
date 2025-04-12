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
  alpha,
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
} from "../../styles/customStyles";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import SkeletonTable from "../../components/utils/SkeletonTable";
import { formatDate } from "../../utils/dateUtils";
import { reportContributionDepartment } from "../../types/user";
import { getDepEngagementColor } from "../../utils/chipHelpers";

interface DepartmentContributionProps {
  data: reportContributionDepartment[];
  loading: boolean;
}

const DepartmentContribution: React.FC<DepartmentContributionProps> = ({
  data = [],
  loading = false,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [sortConfig, setSortConfig] = useState<{
    field: "department" | "contributors" | "contributionRate";
    direction: "asc" | "desc";
  }>({
    field: "department",
    direction: "asc",
  });

  // Pagination
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(data?.length / itemsPerPage);

  const [filter, setFilter] = useState("Term-1");

  const sortedReport = useMemo(() => {
    if (!Array.isArray(data)) return [];
    return [...data].sort((a, b) => {
      let valueA: any, valueB: any;

      if (sortConfig.field === "department") {
        valueA = a.departmentName.toLowerCase().trim();
        valueB = b.departmentName.toLowerCase().trim();
      } else if (sortConfig.field === "contributors") {
        valueA = a.contributors;
        valueB = b.contributors;
      } else if (sortConfig.field === "contributionRate") {
        valueA = a.contributionRate;
        valueB = b.contributionRate;
      } else {
        return 0;
      }

      if (valueA < valueB) return sortConfig.direction === "asc" ? -1 : 1;
      if (valueA > valueB) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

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

  const handleSort = (
    field: "department" | "contributors" | "contributionRate"
  ) => {
    setSortConfig((prev) => ({
      field,
      direction:
        prev.field === field && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <>
      {/* Title and Filters */}
      <Box sx={{ mb: 2 }}>
        <Box
          sx={{
            display: "flex",

            justifyContent: "flex-end",
            alignItems: "end",
            gap: isMobile ? 2 : 0,
          }}
        >
          {/* <Typography variant="h6" gutterBottom>
            Department Engagement Report
          </Typography> */}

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

      {loading ? (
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
                  <CustomTableCell sx={{ cursor: "pointer", minWidth: 200 }}>
                    <TableSortLabel
                      active={sortConfig?.field === "department"}
                      direction={sortConfig?.direction}
                      onClick={() => handleSort("department")}
                      IconComponent={() => (
                        <CustomSortIcon
                          active={sortConfig.field === "department"}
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
                      Department
                    </TableSortLabel>
                  </CustomTableCell>

                  <CustomTableCell sx={{ cursor: "pointer", minWidth: 200 }}>
                    <TableSortLabel
                      active={sortConfig?.field === "contributors"}
                      direction={sortConfig?.direction}
                      onClick={() => handleSort("contributors")}
                      IconComponent={() => (
                        <CustomSortIcon
                          active={sortConfig.field === "contributors"}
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
                      Total Members
                    </TableSortLabel>
                  </CustomTableCell>

                  <CustomTableCell sx={{ minWidth: 50 }}>
                    Contributor
                  </CustomTableCell>

                  <CustomTableCell sx={{ minWidth: 100 }}>
                    Ideas
                  </CustomTableCell>

                  <CustomTableCell sx={{ minWidth: 80 }}>
                    <TableSortLabel
                      active={sortConfig.field === "contributionRate"}
                      direction={sortConfig.direction}
                      onClick={() => handleSort("contributionRate")}
                      IconComponent={() => (
                        <CustomSortIcon
                          active={sortConfig.field === "contributionRate"}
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
                      Comments
                    </TableSortLabel>
                  </CustomTableCell>
                  <CustomTableCell align="center" sx={{ minWidth: 100 }}>
                    Contribution (%)
                  </CustomTableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {paginatedReports.map((report) => {
                  const variant = getDepEngagementColor(
                    report?.contributionRate
                  );
                  return (
                    <TableRow key={report.id}>
                      <BodyTableCell>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Typography>{report.departmentName}</Typography>
                        </Stack>
                      </BodyTableCell>
                      <BodyTableCell>{report.totalMember}</BodyTableCell>
                      <BodyTableCell align="center">
                        {report.contributors}
                      </BodyTableCell>
                      <BodyTableCell align="center">
                        {report.idea}
                      </BodyTableCell>
                      <BodyTableCell align="center">
                        {report.comments}
                      </BodyTableCell>
                      <BodyTableCell align="center">
                        <EngagementChip
                          sx={{
                            bgcolor: alpha(theme.palette[variant]?.main, 0.2),
                            color: theme.palette[variant]?.main,
                          }}
                          label={`${Math.round(report.contributionRate)}%`}
                          size="small"
                        />
                      </BodyTableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
          {!loading && (
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                justifyContent: { xs: "center", sm: "space-between" },
                alignItems: "center",
                width: "100%",
                gap: { xs: 2, sm: 0 },
              }}
            >
              <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(_, page) => setCurrentPage(page)}
                  variant="outlined"
                  shape="rounded"
                  sx={{ my: 2 }}
                />
              </Box>
              <Typography
                variant="body2"
                color="gray"
                sx={{
                  alignSelf: { xs: "flex-end", sm: "center" },
                  mr: { xs: 1, sm: 0 },
                }}
              >
                {paginatedReports?.length} rows found
              </Typography>
            </Box>
          )}
        </>
      )}
    </>
  );
};

export default DepartmentContribution;
