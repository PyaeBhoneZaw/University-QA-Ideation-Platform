"use client"

import type React from "react"

import { useState } from "react"
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Typography,
  Tooltip,
  useMediaQuery,
  useTheme,
  styled,
  alpha,
} from "@mui/material"
import { Visibility, ChevronLeft, ChevronRight, FirstPage, LastPage } from "@mui/icons-material"
import ReportedIdeaDetailsDialog from "../../components/utils/ReportedIdeaDetailsDialog"
import { BodyTableCell, CustomTableCell } from "../../styles/customStyles"

const StatusChip = styled(Chip)<{ status: string }>(({ theme, status }) => ({
  fontWeight: 500,
  fontSize: "0.75rem",
  backgroundColor:
    status === "approved" || status === "APPROVED"
      ? alpha(theme.palette.success.main, 0.2)
      : status === "rejected"
        ? alpha(theme.palette.error.main, 0.2)
        : alpha(theme.palette.warning.main, 0.2),
  color:
    status === "approved" || status === "APPROVED"
      ? theme.palette.success.dark
      : status === "rejected"
        ? theme.palette.error.dark
        : theme.palette.warning.dark,
  border: `1px solid ${
    status === "approved" || status === "APPROVED"
      ? theme.palette.success.main
      : status === "rejected"
        ? theme.palette.error.main
        : theme.palette.warning.main
  }`,
  height: 24,
}))

// Types
interface Idea {
  id: number
  title: string
  description: string
}

interface User {
  id: number
  fullname: string
  email: string
}

export interface ReportedIdea {
  id: number
  ideaId: number
  reportedByUserId: number
  reason: string
  createdAt: string
  status: string
  idea: Idea
  reportedByUser: User
}

const reportedIdeasData = {
  success: true,
  result: [
    {
      id: 1,
      ideaId: 64,
      reportedByUserId: 17,
      reason: "This idea is so bad.",
      createdAt: "2025-04-02T12:11:49.141Z",
      status: "APPROVED",
      idea: {
        id: 64,
        title: "Smart Parking System for Universities",
        description: "Another testing...",
      },
      reportedByUser: {
        id: 17,
        fullname: "Thant Ko",
        email: "thantko@example.com",
      },
    },
    {
      id: 2,
      ideaId: 81,
      reportedByUserId: 5,
      reason: "Testing idea report.",
      createdAt: "2025-04-03T08:37:54.437Z",
      status: "pending",
      idea: {
        id: 81,
        title: "Idea from Thant Ko Testing Email 2",
        description: "Hi",
      },
      reportedByUser: {
        id: 5,
        fullname: "Daniel Rossi",
        email: "daniel@example.com",
      },
    },
    {
      id: 3,
      ideaId: 78,
      reportedByUserId: 5,
      reason: "testing UI",
      createdAt: "2025-04-03T08:39:07.895Z",
      status: "pending",
      idea: {
        id: 78,
        title: "Idea from Thant Ko Testing Email",
        description: "Hi",
      },
      reportedByUser: {
        id: 5,
        fullname: "Daniel Rossi",
        email: "daniel@example.com",
      },
    },
    {
      id: 4,
      ideaId: 57,
      reportedByUserId: 5,
      reason: "testing UI",
      createdAt: "2025-04-03T09:13:21.825Z",
      status: "pending",
      idea: {
        id: 57,
        title: "Test Title",
        description: "Test Idea",
      },
      reportedByUser: {
        id: 5,
        fullname: "Daniel Rossi",
        email: "daniel@example.com",
      },
    },
    {
      id: 10,
      ideaId: 80,
      reportedByUserId: 8,
      reason: "test",
      createdAt: "2025-04-03T10:08:23.510Z",
      status: "pending",
      idea: {
        id: 80,
        title: "Idea from Thant Ko Testing Email 2",
        description: "Hi",
      },
      reportedByUser: {
        id: 8,
        fullname: "Ronald Weasley",
        email: "ronald@example.com",
      },
    },
  ],
}

const ReportedIdeaListings: React.FC = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const [reports, setReports] = useState<ReportedIdea[]>(reportedIdeasData.result)
  const [page, setPage] = useState(1)
  const [rowsPerPage] = useState(5)
  const [selectedReport, setSelectedReport] = useState<ReportedIdea | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  // Calculate pagination
  const indexOfLastItem = page * rowsPerPage
  const indexOfFirstItem = indexOfLastItem - rowsPerPage
  const currentItems = reports.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(reports.length / rowsPerPage)

  // Handle actions
  const handleView = (report: ReportedIdea) => {
    console.log("View report details:", report)
    setSelectedReport(report)
    setDialogOpen(true)
  }

  const handleApprove = (report: ReportedIdea) => {
    console.log("Approve report:", report)
    setReports(reports.map((r) => (r.id === report.id ? { ...r, status: "APPROVED" } : r)))
  }

  const handleReject = (report: ReportedIdea) => {
    console.log("Reject report:", report)
    setReports(reports.map((r) => (r.id === report.id ? { ...r, status: "rejected" } : r)))
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
  }

  // Pagination controls
  const goToFirstPage = () => setPage(1)
  const goToPreviousPage = () => setPage((prev) => Math.max(prev - 1, 1))
  const goToNextPage = () => setPage((prev) => Math.min(prev + 1, totalPages))
  const goToLastPage = () => setPage(totalPages)

  return (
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
        <Table stickyHeader size="small" sx={{ minWidth: isMobile ? 650 : 1024 }}>
          <TableHead>
            <TableRow>
              <CustomTableCell sx={{ minWidth: 200 }}>Idea Title</CustomTableCell>
              <CustomTableCell sx={{ minWidth: 140 }}>Reported At</CustomTableCell>
              <CustomTableCell sx={{ minWidth: 140 }}>Reported By</CustomTableCell>
              <CustomTableCell sx={{ minWidth: 100 }}>Status</CustomTableCell>
              <CustomTableCell align="center" sx={{ width: 120 }}>
                Actions
              </CustomTableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {currentItems.map((report) => (
              <TableRow key={report.id} hover sx={{ "&:last-child td": { borderBottom: 0 } }}>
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
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography variant="body2">
                      {new Date(report.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                      })}
                      ,
                    </Typography>
                    <Typography variant="body2">
                      {new Date(report.createdAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </Typography>
                  </Box>
                </BodyTableCell>
                <BodyTableCell>
                  <Typography variant="body2">{report.reportedByUser.fullname}</Typography>
                </BodyTableCell>
                <BodyTableCell align="center">
                  <StatusChip size="small" label={report.status.toLowerCase()} status={report.status.toLowerCase()} />
                </BodyTableCell>
                <BodyTableCell align="center">
                  <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
                    <Tooltip title="View Details">
                      <IconButton size="small" onClick={() => handleView(report)}>
                        <Visibility />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </BodyTableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "flex-end",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: { xs: 1, sm: 0 },
          my: 2,
        }}
      >
        <Typography variant="body2" color="gray">
          {reports.length} reports found
        </Typography>
      </Box>

      {/* Details Dialog */}
      <ReportedIdeaDetailsDialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        report={selectedReport}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </>
  )
}

export default ReportedIdeaListings

