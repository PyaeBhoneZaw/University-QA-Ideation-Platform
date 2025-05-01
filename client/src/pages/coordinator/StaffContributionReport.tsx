import React, { useMemo, useState, useEffect } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography,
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
import { ArrowDownward, ArrowUpward } from "@mui/icons-material";
import {
  CustomTableCell,
  BodyTableCell,
  EngagementChip,
  DashboardPaperCard,
} from "../../styles/customStyles";
import SkeletonTable from "../../components/utils/SkeletonTable";
import { formatdate } from "../../utils/dateUtils";
import { getStaffEngagementColor } from "../../utils/chipHelpers";

interface StaffContributionReportProps {
  academicYears?: Array<{
    academicYear: string;
    startDate: string;
    closureDate: string;
    staffContributions: Array<{
      staffId: number;
      name: string;
      email: string;
      ideaCount: number;
      commentCount: number;
      contributionPercentage: number;
      lastLogin?: string;
    }>;
  }>;
  loading: boolean;
  onTermChange?: (term: string) => void;
}

// Custom Sort Icon
export const CustomSortIcon = ({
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

const StaffContributionReport: React.FC<StaffContributionReportProps> = ({
  academicYears = [],
  loading = false,
  onTermChange,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const latestTerm = useMemo(() => {
    if (!academicYears.length) return null;
    return [...academicYears].sort(
      (a, b) =>
        new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
    )[0];
  }, [academicYears]);

  // Initialize with the latest term
  const [selectedTerm, setSelectedTerm] = useState<string>(
    latestTerm?.academicYear || ""
  );

  useEffect(() => {
    if (latestTerm && !selectedTerm) {
      setSelectedTerm(latestTerm.academicYear);
    }
  }, [latestTerm, selectedTerm]);

  const [sortConfig, setSortConfig] = useState<{
    field: "name" | "email" | "contributionPercentage";
    direction: "asc" | "desc";
  }>({
    field: "name",
    direction: "asc",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const availableTerms = useMemo(() => {
    return academicYears.map((year) => ({
      label: year.academicYear,
      value: year.academicYear,
    }));
  }, [academicYears]);

  const filteredStaffs = useMemo(() => {
    if (!selectedTerm) return [];
    const selectedYear = academicYears.find(
      (year) => year.academicYear === selectedTerm
    );
    return selectedYear?.staffContributions || [];
  }, [selectedTerm, academicYears]);

  const handleTermChange = (term: string) => {
    setSelectedTerm(term);
    setCurrentPage(1);
    onTermChange?.(term);
  };

  const sortedStaffs = useMemo(() => {
    return [...filteredStaffs].sort((a, b) => {
      const field = sortConfig.field;
      const direction = sortConfig.direction === "asc" ? 1 : -1;

      if (field === "name" || field === "email") {
        return direction * a[field].localeCompare(b[field]);
      }
      return direction * (a[field] - b[field]);
    });
  }, [filteredStaffs, sortConfig]);

  // Pagination
  const paginatedStaffs = useMemo(() => {
    return sortedStaffs.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [sortedStaffs, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredStaffs.length / itemsPerPage);

  const handleSort = (field: typeof sortConfig.field) => {
    setSortConfig((prev) => ({
      field,
      direction:
        prev.field === field && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <DashboardPaperCard sx={{ p: 3, mt: 2 }}>
      <Box sx={{ mb: 2 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography variant="h6">Contribution Report by Staff</Typography>

          {availableTerms.length > 0 && (
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel
                sx={{ color: theme.palette.grey[400] }}
                color="secondary"
              >
                Academic Term
              </InputLabel>
              <Select
                value={selectedTerm}
                onChange={(e) => handleTermChange(e.target.value as string)}
                label="Academic Term"
                color="secondary"
              >
                {availableTerms.map((term) => (
                  <MenuItem key={term.value} value={term.value}>
                    {term.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        </Box>
      </Box>

      {loading ? (
        <SkeletonTable rows={5} columns={6} />
      ) : filteredStaffs.length === 0 ? (
        <Typography
          variant="body1"
          sx={{
            color: theme.palette.grey[400],
          }}
        >
          No staff contribution data available
        </Typography>
      ) : (
        <>
          <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <CustomTableCell>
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
                    >
                      Name
                    </TableSortLabel>
                  </CustomTableCell>
                  <CustomTableCell>
                    <TableSortLabel
                      active={sortConfig.field === "email"}
                      direction={sortConfig.direction}
                      onClick={() => handleSort("email")}
                      IconComponent={() => (
                        <CustomSortIcon
                          active={sortConfig.field === "email"}
                          direction={sortConfig.direction}
                        />
                      )}
                    >
                      Email
                    </TableSortLabel>
                  </CustomTableCell>
                  <CustomTableCell>Ideas</CustomTableCell>
                  <CustomTableCell>Comments</CustomTableCell>
                  <CustomTableCell>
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
                    >
                      Contribution (%)
                    </TableSortLabel>
                  </CustomTableCell>
                  <CustomTableCell>Last Login</CustomTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedStaffs.map((staff) => (
                  <TableRow key={staff.staffId}>
                    <BodyTableCell>{staff.name}</BodyTableCell>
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
                        sx={{
                          color:
                            theme.palette[
                              getStaffEngagementColor(
                                staff.contributionPercentage
                              )
                            ].main,
                          bgcolor: alpha(
                            theme.palette[
                              getStaffEngagementColor(
                                staff.contributionPercentage
                              )
                            ].main,
                            0.2
                          ),
                        }}
                      />
                    </BodyTableCell>
                    <BodyTableCell>
                      {staff.lastLogin ? formatdate(staff.lastLogin) : "N/A"}
                    </BodyTableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {totalPages > 1 && (
            <Stack spacing={2} alignItems="center" sx={{ mt: 3 }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={(_, page) => setCurrentPage(page)}
                color="primary"
              />
            </Stack>
          )}
        </>
      )}
    </DashboardPaperCard>
  );
};

export default StaffContributionReport;
