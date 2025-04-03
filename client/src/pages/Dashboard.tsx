import React, { useState } from "react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Tab,
  Tabs,
  useTheme,
  useMediaQuery,
  Card,
  CardContent,
  Divider,
  Chip,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  FormatListBulleted as ListIcon,
  Report as ReportIcon,
  Analytics as AnalyticsIcon,
} from "@mui/icons-material";
import IdeaListingsTable from "./ManagerIdeaListings";
import ReportedIdeasTable from "./ReportedIdeaTable";

// Mock data
const mockCategories = [
  "Process Improvement",
  "Technology",
  "Student Experience",
  "Staff Wellness",
  "Environmental",
  "Academic Quality",
  "Curriculum",
  "Research",
];

const mockDepartments = [
  "Computer Science",
  "Business School",
  "Engineering",
  "Humanities",
  "Medical School",
  "Student Affairs",
  "Administration",
  "Library Services",
];

// Sample ideas data
const sampleIdeas = [
  {
    id: "1",
    topic: "Interactive Code Review Platform for CS Students",
    author: "Jane Smith",
    isAnonymous: false,
    department: "Computer Science",
    engagement: 87,
    category: "Technology",
    createdAt: "2025-02-15T10:30:00Z",
    votes: 45,
    views: 120,
  },
  {
    id: "2",
    topic: "Virtual Reality Lab for Engineering Courses",
    author: "Anonymous",
    isAnonymous: true,
    department: "Engineering",
    engagement: 76,
    category: "Technology",
    createdAt: "2025-03-01T14:15:00Z",
    votes: 38,
    views: 95,
  },
  {
    id: "3",
    topic: "Flexible Working Hours for Administrative Staff",
    author: "Robert Johnson",
    isAnonymous: false,
    department: "Administration",
    engagement: 92,
    category: "Staff Wellness",
    createdAt: "2025-02-20T09:45:00Z",
    votes: 62,
    views: 145,
  },
  {
    id: "4",
    topic: "Sustainable Cafeteria Practices",
    author: "Anonymous",
    isAnonymous: true,
    department: "Student Affairs",
    engagement: 65,
    category: "Environmental",
    createdAt: "2025-03-10T16:20:00Z",
    votes: 29,
    views: 88,
  },
  {
    id: "5",
    topic: "Digital Textbook Subscription Service",
    author: "Maria Garcia",
    isAnonymous: false,
    department: "Library Services",
    engagement: 81,
    category: "Academic Quality",
    createdAt: "2025-02-25T11:10:00Z",
    votes: 41,
    views: 110,
  },
  {
    id: "6",
    topic: "Cross-Department Research Initiatives",
    author: "Anonymous",
    isAnonymous: true,
    department: "Research",
    engagement: 58,
    category: "Research",
    createdAt: "2025-03-05T13:40:00Z",
    votes: 25,
    views: 72,
  },
  {
    id: "7",
    topic: "Mental Health Support Program for Students",
    author: "David Chen",
    isAnonymous: false,
    department: "Student Affairs",
    engagement: 95,
    category: "Student Experience",
    createdAt: "2025-03-12T10:05:00Z",
    votes: 78,
    views: 190,
  },
  {
    id: "8",
    topic: "Paperless Grading System",
    author: "Anonymous",
    isAnonymous: true,
    department: "Computer Science",
    engagement: 79,
    category: "Process Improvement",
    createdAt: "2025-02-18T15:30:00Z",
    votes: 52,
    views: 125,
  },
  {
    id: "9",
    topic: "Faculty Mentorship Program",
    author: "Laura Williams",
    isAnonymous: false,
    department: "Business School",
    engagement: 83,
    category: "Academic Quality",
    createdAt: "2025-03-07T09:20:00Z",
    votes: 47,
    views: 118,
  },
  {
    id: "10",
    topic: "Online Learning Resources Expansion",
    author: "Anonymous",
    isAnonymous: true,
    department: "Humanities",
    engagement: 71,
    category: "Curriculum",
    createdAt: "2025-02-28T14:50:00Z",
    votes: 35,
    views: 92,
  },
  {
    id: "11",
    topic: "Interdisciplinary Curriculum Development",
    author: "Michael Brown",
    isAnonymous: false,
    department: "Medical School",
    engagement: 68,
    category: "Curriculum",
    createdAt: "2025-03-15T11:25:00Z",
    votes: 31,
    views: 85,
  },
  {
    id: "12",
    topic: "Campus Recycling Initiative",
    author: "Anonymous",
    isAnonymous: true,
    department: "Administration",
    engagement: 74,
    category: "Environmental",
    createdAt: "2025-03-02T16:15:00Z",
    votes: 44,
    views: 103,
  },
];

// Sample reported ideas data
const sampleReportedIdeas = [
  {
    id: "r1",
    ideaId: "4",
    topic: "Sustainable Cafeteria Practices",
    author: "QA Coordinator",
    reportedUser: "Anonymous User (ID: 24601)",
    reason: "Content contains misleading information about university policies",
    status: "pending",
    reportDate: "2025-03-15T10:30:00Z",
  },
  {
    id: "r2",
    ideaId: "8",
    topic: "Paperless Grading System",
    author: "Department Head",
    reportedUser: "Anonymous User (ID: 13579)",
    reason: "Inappropriate language in comments section",
    status: "suspended",
    reportDate: "2025-03-14T14:45:00Z",
  },
  {
    id: "r3",
    ideaId: "2",
    topic: "Virtual Reality Lab for Engineering Courses",
    author: "Staff Member",
    reportedUser: "Anonymous User (ID: 98765)",
    reason: "Post contains personal attacks on faculty members",
    status: "pending",
    reportDate: "2025-03-16T09:15:00Z",
  },
  {
    id: "r4",
    ideaId: "10",
    topic: "Online Learning Resources Expansion",
    author: "QA Coordinator",
    reportedUser: "Anonymous User (ID: 24680)",
    reason: "Comment contains commercial promotion/advertising",
    status: "suspended",
    reportDate: "2025-03-13T16:20:00Z",
  },
  {
    id: "r5",
    ideaId: "6",
    topic: "Cross-Department Research Initiatives",
    author: "Faculty Member",
    reportedUser: "Anonymous User (ID: 13578)",
    reason: "Post includes confidential information about ongoing research",
    status: "resolved",
    reportDate: "2025-03-10T11:30:00Z",
  },
  {
    id: "r6",
    ideaId: "12",
    topic: "Campus Recycling Initiative",
    author: "Department Head",
    reportedUser: "Anonymous User (ID: 36925)",
    reason: "Content violates university harassment policy",
    status: "pending",
    reportDate: "2025-03-17T13:45:00Z",
  },
];

// Define tab panel component
interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

const QAManagerDashboard: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const reportedCount = sampleReportedIdeas.filter(
    (idea) => idea.status === "pending"
  ).length;

  // Summary stats calculation
  const ideaStats = {
    totalIdeas: sampleIdeas.length,
    totalAnonymous: sampleIdeas.filter((idea) => idea.isAnonymous).length,
    averageEngagement: Math.round(
      sampleIdeas.reduce((acc, idea) => acc + idea.engagement, 0) /
        sampleIdeas.length
    ),
    departmentBreakdown: sampleIdeas.reduce((acc, idea) => {
      acc[idea.department] = (acc[idea.department] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    categoryBreakdown: sampleIdeas.reduce((acc, idea) => {
      acc[idea.category] = (acc[idea.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
  };

  return (
    <Box
      sx={{
        flexGrow: 1,
        bgcolor: "background.default",
        minHeight: "100vh",
        py: 3,
      }}
    >
      <Container maxWidth="xl">
        <Typography
          variant="h4"
          component="h1"
          sx={{ mb: 4, fontWeight: "bold" }}
        >
          QA Manager Dashboard
        </Typography>

        {/* Dashboard Overview */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={3}
              sx={{
                p: 2,
                display: "flex",
                flexDirection: "column",
                height: 140,
                bgcolor: theme.palette.info.main,
                color: "white",
              }}
            >
              <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
                Total Ideas
              </Typography>
              <Typography variant="h3" component="p">
                {ideaStats.totalIdeas}
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={3}
              sx={{
                p: 2,
                display: "flex",
                flexDirection: "column",
                height: 140,
                bgcolor: theme.palette.info.light,
                color: "white",
              }}
            >
              <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
                Anonymous Ideas
              </Typography>
              <Typography variant="h3" component="p">
                {ideaStats.totalAnonymous}
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={3}
              sx={{
                p: 2,
                display: "flex",
                flexDirection: "column",
                height: 140,
                bgcolor: theme.palette.error.light,
                color: "white",
              }}
            >
              <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
                Avg. Engagement
              </Typography>
              <Typography variant="h3" component="p">
                {ideaStats.averageEngagement}%
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={3}
              sx={{
                p: 2,
                display: "flex",
                flexDirection: "column",
                height: 140,
                bgcolor: theme.palette.error.main,
                color: "white",
              }}
            >
              <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
                Pending Reports
              </Typography>
              <Typography variant="h3" component="p">
                {reportedCount}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Tabs Navigation */}
        <Paper sx={{ mb: 3 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            variant={isMobile ? "fullWidth" : "standard"}
            aria-label="qa manager dashboard tabs"
            sx={{ borderBottom: 1, borderColor: "divider" }}
            textColor="secondary"
            indicatorColor="secondary"
          >
            <Tab
              icon={<ListIcon />}
              label="Idea Listings"
              iconPosition="start"
              color="secondary"
              sx={{
                color: tabValue === 0 ? "secondary.main" : "gray",
                "&.Mui-selected": {
                  color: "secondary.main",
                },
              }}
            />
            <Tab
              icon={<ReportIcon />}
              label={`Reported Ideas ${
                reportedCount > 0 ? `(${reportedCount})` : ""
              }`}
              iconPosition="start"
              sx={{
                "& .MuiTab-iconWrapper": {
                  color: reportedCount > 0 ? "error.main" : "inherit",
                },
                color: tabValue === 1 ? "secondary.main" : "gray",
                "&.Mui-selected": {
                  color: "secondary.main",
                },
              }}
            />
            <Tab
              icon={<AnalyticsIcon />}
              label="Analytics"
              iconPosition="start"
              sx={{
                color: tabValue === 3 ? "secondary.main" : "gray",
                "&.Mui-selected": {
                  color: "secondary.main",
                },
              }}
            />
          </Tabs>
        </Paper>

        {/* Tab Panels */}
        <TabPanel value={tabValue} index={0}>
          <IdeaListingsTable
            ideas={sampleIdeas}
            categories={mockCategories}
            departments={mockDepartments}
          />
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <ReportedIdeasTable reportedIdeas={sampleReportedIdeas} />
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h5" component="h2" sx={{ mb: 3 }}>
              Data Analytics
            </Typography>
          </Paper>
        </TabPanel>
      </Container>
    </Box>
  );
};

export default QAManagerDashboard;
