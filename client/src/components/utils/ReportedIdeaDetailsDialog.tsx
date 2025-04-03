"use client"

import React from "react"
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Box,
  Divider,
  Button,
  Chip,
  useTheme,
  useMediaQuery,
  styled,
  Paper,
} from "@mui/material"
import { Close } from "@mui/icons-material"
import { ReportedIdea } from "../../pages/manager/ReportedIdeaListings"

const StatusChip = styled(Chip)<{ status: string }>(({ theme, status }) => ({
  fontSize: '0.7rem',
  height: 24,
  backgroundColor: {
    approved: '#E7F3EF',
    rejected: '#FAEAEB',
    pending: '#FFF8E6'
  }[status],
  color: {
    approved: '#1E8A69',
    rejected: '#D14343',
    pending: '#B97D12'
  }[status],
  borderRadius: '4px',
  fontWeight: 500,
  textTransform: 'capitalize',
  padding: '0 8px',
  border: 'none'
}))

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: '8px',
    width: '100%',
    maxWidth: '550px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    overflow: 'hidden'
  },
}))

const IdeaCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2.5),
  borderRadius: '6px',
  backgroundColor: theme.palette.background.default,
  border: `1px solid ${theme.palette.divider}`,
  marginBottom: theme.spacing(3),
  marginTop: theme.spacing(1)
}))

// Label for section headers with better contrast
const SectionLabel = styled(Typography)(({ theme }) => ({
  fontSize: '0.75rem',
  fontWeight: 500,
  color: theme.palette.mode === 'dark' ? '#A0A8B7' : '#5C6273', // Improved contrast
  marginBottom: theme.spacing(0.5),
  textTransform: 'uppercase',
  letterSpacing: '0.3px'
}))

interface ReportedIdeaDetailsDialogProps {
  open: boolean
  onClose: () => void
  report: ReportedIdea | null
  onApprove: (report: ReportedIdea) => void
  onReject: (report: ReportedIdea) => void
}

const ReportedIdeaDetailsDialog: React.FC<ReportedIdeaDetailsDialogProps> = ({
  open,
  onClose,
  report,
  onApprove,
  onReject,
}) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  if (!report) return null

  return (
    <StyledDialog
      open={open}
      onClose={onClose}
      fullScreen={isMobile}
      PaperProps={{ elevation: 0 }}
    >
      <DialogTitle sx={{ 
        p: 2.5,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Typography variant="h6" fontWeight={500} color="text.primary">
          Report Details
        </Typography>
        <IconButton 
          onClick={onClose} 
          size="small"
          sx={{ color: theme.palette.mode === 'dark' ? '#A0A8B7' : '#5C6273' }}
        >
          <Close fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ px: 2.5, py: 0 }}>
        {/* Emphasized Idea Section */}
        <Box>
          <Typography 
            variant="subtitle2" 
            color="primary"
            sx={{ 
              fontWeight: 600,
              fontSize: '0.8rem',
              letterSpacing: '0.3px'
            }}
          >
            REPORTED IDEA
          </Typography>

          <IdeaCard elevation={0}>
            <Typography 
              variant="h6" 
              fontWeight={600} 
              sx={{ 
                mb: 1.5,
                color: theme.palette.text.primary
              }}
            >
              {report.idea.title}
            </Typography>
            <Typography 
              variant="body1" 
              sx={{ 
                lineHeight: 1.6,
                color: theme.palette.mode === 'dark' ? '#CED3DE' : '#333642' // Improved contrast
              }}
            >
              {report.idea.description}
            </Typography>
          </IdeaCard>
        </Box>

        {/* Other sections with improved contrast */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <SectionLabel>Status</SectionLabel>
              <StatusChip 
                label={report.status.toLowerCase()} 
                status={report.status.toLowerCase()} 
              />
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <SectionLabel>Date Reported</SectionLabel>
              <Typography 
                variant="body2"
                sx={{ color: theme.palette.mode === 'dark' ? '#CED3DE' : '#333642' }}
              >
                {new Date(report.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ mb: 2 }}>
            <SectionLabel>Reported By</SectionLabel>
            <Typography 
              variant="body2" 
              sx={{ color: theme.palette.mode === 'dark' ? '#CED3DE' : '#333642', fontWeight: 500 }}
            >
              {report.reportedByUser.fullname}
            </Typography>
            <Typography 
              variant="body2"
              sx={{ color: theme.palette.mode === 'dark' ? '#A0A8B7' : '#5C6273', fontSize: '0.85rem' }}
            >
              {report.reportedByUser.email}
            </Typography>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ mb: 1 }}>
            <SectionLabel>Reason for Report</SectionLabel>
            <Typography 
              variant="body2"
              sx={{ 
                lineHeight: 1.6, 
                color: theme.palette.mode === 'dark' ? '#CED3DE' : '#333642' 
              }}
            >
              {report.reason}
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ 
        p: 2.5,
        gap: 1 
      }}>
        <Box sx={{ flexGrow: 1 }} />
        <Button 
          onClick={onClose} 
          variant="text"
          size="small"
          sx={{ 
            color: theme.palette.mode === 'dark' ? '#A0A8B7' : '#5C6273',
            textTransform: 'none',
            '&:hover': {
              backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'
            }
          }}
        >
          Close
        </Button>
        
        {report.status.toLowerCase() === 'pending' && (
          <>
            <Button
              onClick={() => onReject(report)}
              size="small"
              variant="outlined"
              color="error"
              sx={{ 
                textTransform: 'none',
                borderRadius: '4px',
                fontWeight: 400,
              }}
            >
              Reject
            </Button>
            <Button
              onClick={() => onApprove(report)}
              size="small"
              variant="contained"
              color="primary"
              sx={{ 
                textTransform: 'none',
                borderRadius: '4px',
                boxShadow: 'none',
                fontWeight: 400,
              }}
            >
              Approve
            </Button>
          </>
        )}
      </DialogActions>
    </StyledDialog>
  )
}

export default ReportedIdeaDetailsDialog