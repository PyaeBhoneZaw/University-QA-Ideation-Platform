"use client"
import type React from "react"
import {
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Box,
  Divider,
  Button,
  useMediaQuery,
} from "@mui/material"
import {
  Close,
  Check,
  WarningAmber
} from "@mui/icons-material"
import {
  ReportedIdeaDialog,
  ReportStatusChip,
  ReportedIdeaSectionLabel,
  ReportedIdeaCard,
} from "../../styles/customStyles"
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { ReportedIdeaInfo } from "../../types/idea"
import theme from "../../theme/theme"
import useReportedIdeas from "../../hooks/ideas/useReportedIdeas"
import { useState } from "react"

interface ReportedIdeaDetailsDialogProps {
  open: boolean,
  report: ReportedIdeaInfo | null,
  onClose: () => void,
  fetchReportedIdeas: () => void,
}

export const ReportedIdeaDetailsDialog: React.FC<ReportedIdeaDetailsDialogProps> = ({
  open,
  onClose,
  report,
  fetchReportedIdeas,
}) => {
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const { updateReportedIdeaStatus, updating } = useReportedIdeas()
  const [actionInProgress, setActionInProgress] = useState<"REJECTING" | "APPROVING" | null>(null);

  if (!report) return null

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const handleClose = () => {
    onClose()
  }
  const handleUpdateStatus = async (status: "APPROVED" | "REJECTED") => {
    if (!report) return
    setActionInProgress(status === "APPROVED" ? "APPROVING" : "REJECTING");
    await updateReportedIdeaStatus(report.id.toString(), status)
    fetchReportedIdeas()
    onClose()
    setActionInProgress(null);
  }

  return (
    <ReportedIdeaDialog open={open} onClose={handleClose} fullScreen={isMobile} >
      <DialogTitle
        sx={{
          p: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: theme.palette.secondary.main,
          color: theme.palette.common.white,
        }}
      >
        <Typography variant="h6"  fontWeight={600} >
          Report Details
        </Typography>
        <IconButton
          onClick={handleClose}
          disabled={updating}
          size="small" >
          <Close fontSize="small" sx={{color:'white'}}/>
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ px: 3, py: 0, mt: 3 }}>
        {/* Emphasized Idea Section */}
        <Box>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 600,
              fontSize: "0.75rem",
              letterSpacing: "0.5px",
              color: theme.palette.info.main,
              textTransform: "uppercase",
              mb: 1,
            }}
          >
            Reported Idea
          </Typography>

          <ReportedIdeaCard elevation={0}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Typography
                variant="h6"
                fontWeight={600}
                sx={{
                  mb: 1.5,
                  color: theme.palette.text.primary,
                }}
              >
                {report.idea.title}
              </Typography>
              <IconButton
                size="small"
                sx={{ mb: 1.5 }}
                onClick={() =>
                  window.open(`/ideas/${report.idea.id}`, '_blank')
                }
              >
                <OpenInNewIcon fontSize="small" />
              </IconButton>
            </Box>
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
              }}
            >
              {report.idea.description}
            </Typography>
          </ReportedIdeaCard>
        </Box>

        {/* Status and Date Section */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
          <Box>
            <ReportedIdeaSectionLabel>Status</ReportedIdeaSectionLabel>
            <ReportStatusChip label={report.status.toLowerCase()} status={report.status} />
          </Box>
          <Box sx={{ textAlign: "right" }}>
            <ReportedIdeaSectionLabel>Date Reported</ReportedIdeaSectionLabel>
            <Typography variant="body2" >
              {formatDate(report.createdAt)}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 2.5 }} />

        {/* Reported By Section */}
        <Box sx={{ mb: 2 }}>
          <ReportedIdeaSectionLabel>Reported By</ReportedIdeaSectionLabel>
          <Typography
            variant="body2"
            sx={{ fontWeight: 500 }}
          >
            {report.reportedByUser.fullname} ({report.reportedByUser.email})
          </Typography>
        </Box>

        <Divider sx={{ my: 2.5 }} />

        {/* Reason Section */}
        <Box sx={{ mb: 2 }}>
          <ReportedIdeaSectionLabel>Reason for Report</ReportedIdeaSectionLabel>
          <Typography
            variant="body2"
            sx={{
              lineHeight: 1.6,
            }}
          >
            {report.reason}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions
        sx={{
          p: 3,
          gap: 1,
        }}
      >
        <Box sx={{ flexGrow: 1 }} />
        {(report.status.toUpperCase() === "PENDING") && (
          <>
            <Button
              onClick={() => handleUpdateStatus("REJECTED")}
              size="small"
              variant="contained"
              color="error"
              startIcon={<WarningAmber fontSize="small" sx={{ color: "#fff" }} />}
              disabled={updating || actionInProgress !== null}
              sx={{
                borderRadius: "4px",
                fontWeight: 500,
              }}
            >
              {actionInProgress === "REJECTING" ? "Rejecting..." : "Reject Report"}
            </Button>
            <Button
              onClick={() => handleUpdateStatus("APPROVED")}
              size="small"
              color="success"
              variant="contained"
              startIcon={<Check fontSize="small" sx={{ color: "#fff" }} />}
              disabled={updating || actionInProgress !== null}
              sx={{
                borderRadius: "4px",
                fontWeight: 500,
              }}
            >
              {actionInProgress === "APPROVING" ? "Approving..." : "Approve Report"}
            </Button>
          </>
        )}
      </DialogActions>
    </ReportedIdeaDialog>
  )
}

