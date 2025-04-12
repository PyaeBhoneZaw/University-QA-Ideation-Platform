"use client";
import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Typography,
  Tooltip,
  useMediaQuery,
  useTheme,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Stack,
  Pagination,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { Visibility } from "@mui/icons-material";
import { ReportedIdeaDetailsDialog } from "../../components/utils/ReportedIdeaDetailsDialog";
import {
  BodyTableCell,
  CustomTableCell,
  ReportStatusChip,
} from "../../styles/customStyles";
import { ReportedIdeaInfo } from "../../types/idea";
import SkeletonTable from "../../components/utils/SkeletonTable";

interface ReportedIdeaListingsProps {
  reports: ReportedIdeaInfo[];
  reportsloading: boolean;
  fetchReportedIdeas: () => void;
}

const ReportedIdeaListings: React.FC<ReportedIdeaListingsProps> = ({
  reportsloading,
  reports,
  fetchReportedIdeas,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [selectedReport, setSelectedReport] = useState<ReportedIdeaInfo | null>(
    null
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"latest" | "oldest">("latest");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Filter and sort reports
  const filteredAndSortedReports = reports
    .filter(
      (report) =>
        !statusFilter ||
        report.status.toLowerCase() === statusFilter.toLowerCase()
    )
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortOrder === "latest" ? dateB - dateA : dateA - dateB;
    });

  const totalPages = Math.ceil(filteredAndSortedReports.length / itemsPerPage);
  const paginatedReports = filteredAndSortedReports.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, sortOrder]);

  const handleClearFilters = () => {
    setStatusFilter("");
    setSortOrder("latest");
  };

  const handleView = (report: ReportedIdeaInfo) => {
    setSelectedReport(report);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  return (
    <>
      {/* Filter Controls */}
      <Box
        sx={{
          p: 2,
          my: 2,
          backgroundColor: "#f5f5f5",
          borderRadius: 2,
          boxShadow: 1,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
        }}
      >
        <Stack
          direction={"row"}
          justifyContent="space-between"
          spacing={2}
          sx={{ width: "100%" }}
          alignItems="center"
        >
          <FormControl sx={{ flex: 1 }} size="small">
            <InputLabel
              sx={{ color: theme.palette.grey[400] }}
              color="secondary"
            >
              Sort
            </InputLabel>
            <Select
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(e.target.value as "latest" | "oldest")
              }
              color="secondary"
              label="Sort"
            >
              <MenuItem value="latest">Latest</MenuItem>
              <MenuItem value="oldest">Oldest</MenuItem>
            </Select>
          </FormControl>

          <FormControl sx={{ flex: 1 }} size="small">
            <InputLabel
              sx={{ color: theme.palette.grey[400] }}
              color="secondary"
            >
              Report Status
            </InputLabel>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as string)}
              color="secondary"
              label="Report Status"
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="approved">Approved</MenuItem>
              <MenuItem value="rejected">Rejected</MenuItem>
            </Select>
          </FormControl>
        </Stack>

        <Button
          variant="outlined"
          color="error"
          size="small"
          startIcon={<ClearIcon />}
          sx={{ minWidth: 120, mt: { xs: 2, sm: 0 }, ml: { xs: 0, sm: 2 } }}
          onClick={handleClearFilters}
        >
          Clear All
        </Button>
      </Box>

      {/* Reported Ideas Table */}
      {reportsloading ? (
        <SkeletonTable rows={5} columns={5} />
      ) : (
        <>
          <TableContainer
            component={Paper}
            sx={{
              overflow: "auto",
              boxShadow: 0,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
              mb: 2,
            }}
          >
            <Table
              stickyHeader
              size="small"
              sx={{ minWidth: isMobile ? 650 : 1024 }}
            >
              <TableHead>
                <TableRow>
                  <CustomTableCell sx={{ minWidth: 200 }}>
                    Idea Title
                  </CustomTableCell>
                  <CustomTableCell sx={{ minWidth: 140 }}>
                    Reported At
                  </CustomTableCell>
                  <CustomTableCell sx={{ minWidth: 140 }}>
                    Reported By
                  </CustomTableCell>
                  <CustomTableCell sx={{ minWidth: 100 }}>
                    Status
                  </CustomTableCell>
                  <CustomTableCell align="center" sx={{ width: 120 }}>
                    Action
                  </CustomTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedReports.map((report) => (
                  <TableRow
                    key={report.id}
                    hover
                    sx={{ "&:last-child td": { borderBottom: 0 } }}
                  >
                    <BodyTableCell>
                      <Tooltip title={report.idea.title} placement="top-start">
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 500,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            maxWidth: 400,
                          }}
                        >
                          {report.idea.title}
                        </Typography>
                      </Tooltip>
                    </BodyTableCell>
                    <BodyTableCell>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Typography variant="body2">
                          {new Date(report.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "2-digit",
                              day: "2-digit",
                            }
                          )}
                          ,
                        </Typography>
                        <Typography variant="body2">
                          {new Date(report.createdAt).toLocaleTimeString(
                            "en-US",
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            }
                          )}
                        </Typography>
                      </Box>
                    </BodyTableCell>
                    <BodyTableCell>
                      <Typography variant="body2">
                        {report.reportedByUser.fullname}
                      </Typography>
                    </BodyTableCell>
                    <BodyTableCell align="center">
                      <ReportStatusChip
                        size="small"
                        label={report.status.toLowerCase()}
                        status={report.status.toLowerCase()}
                      />
                    </BodyTableCell>
                    <BodyTableCell align="center">
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          gap: 1,
                        }}
                      >
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => handleView(report)}
                          >
                            <Visibility fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </BodyTableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}

      {!reportsloading && (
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
            {filteredAndSortedReports.length} rows found
          </Typography>
        </Box>
      )}

      {/* Details Dialog */}
      <ReportedIdeaDetailsDialog
        open={dialogOpen}
        report={selectedReport}
        onClose={handleCloseDialog}
        fetchReportedIdeas={fetchReportedIdeas}
      />
    </>
  );
};

export default ReportedIdeaListings;
