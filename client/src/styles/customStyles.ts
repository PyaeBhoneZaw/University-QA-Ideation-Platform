import {
  alpha,
  Box,
  Button,
  Card,
  CardActionArea,
  cardActionAreaClasses,
  Chip,
  Collapse,
  Dialog,
  IconButton,
  Typography,
  LinearProgress,
  List,
  ListItemButton,
  OutlinedInput,
  Paper,
  TableCell,
  TextField,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

interface ActionIconBtnProps {
  isEdit?: boolean;
}

interface CustomCreateBtnProps {
  onClick: () => void;
}

export const Container = styled(Box)(({ theme }) => ({
  padding: "2.5rem",
}));

export const NavItem = styled(ListItemButton)({
  textAlign: "center",
});

export const NavList = styled(List)({
  "& .MuiListItemText-primary": {
    fontSize: "14px",
  },
});

export const NavItemBtn = styled(ListItemButton)(({ theme }) => ({
  display: "flex",
  //flexDirection: "column",
  alignItems: "center",
  //justifyContent: "center",
  //textAlign: "center",
  color: theme.palette?.secondary.dark,

  py: 2,
  gap: "0.5rem",
  borderRadius: "5px",
  "& .MuiSvgIcon-root": {
    color: theme.palette.secondary.main,
  },
  "&:hover": {
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette?.text.secondary,
    "& .MuiSvgIcon-root": {
      color: theme.palette.primary.main,
    },
  },
}));

export const LoginPaper = styled(Paper)(({ theme }) => ({
  padding: "3.5rem",
  width: "100%",
  maxWidth: "400px",
  display: "flex",
  flexDirection: "column",
  borderRadius: "16px",
  gap: 4,
  zIndex: 1,
  backgroundColor: "white",
  [theme.breakpoints.down("sm")]: {
    maxWidth: "100%",
    borderRadius: "16px 16px 0 0",
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    padding: "2rem",
    boxSizing: "border-box",
  },
}));

export const LoginContainer = styled(Box)<{ backgroundImage: string }>(
  ({ theme, backgroundImage }) => ({
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    [theme.breakpoints.down("sm")]: {
      alignItems: "flex-end",
    },
  })
);

export const Overlay = styled(Box)({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0, 0, 0, 0.5)",
});

export const LoadingOverlay = styled(Box)({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1500,
});

export const CustomTextField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    borderRadius: 10,
  },
  "& .MuiInputBase-root": {},
});

export const PasswordField = styled(OutlinedInput)({
  borderRadius: 10,
});

export const TermCard = styled(Card)(({ theme }) => ({
  backgroundColor: theme.palette?.success.main,
  color: theme.palette?.text.secondary,
  width: "280px",
  boxShadow:
    "rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px",
}));

export const CustomDatePicker = styled(DatePicker)(({ theme }) => ({
  width: "100%",

  "& .MuiOutlinedInput-root": {
    "&:hover fieldset": {
      borderColor: theme.palette.secondary.main,
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.palette.secondary.dark,
    },
  },
}));

export const ContentContainer = styled(Box)(({ theme }) => ({
  padding: "1rem ",
  margin: "1rem 4rem",
  [theme.breakpoints.down("md")]: {
    margin: "1rem 2rem",
  },
  [theme.breakpoints.down("sm")]: {
    margin: "1rem 0",
  },
}));
export const IdeaCustomCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  paddingBottom: 0,
  boxShadow: theme.shadows[2],
  backgroundColor: theme.palette.background.paper,
}));

export const VoteIconBox = styled(Button)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.2),
  cursor: "pointer",
}));

export const CategoryChip = styled(Box)(({ theme }) => ({
  display: "inline-flex",
  backgroundColor: alpha(theme.palette.info.main, 0.13),
  //border: `1px solid ${alpha(theme.palette.info.main, 0.3)}`,
  color: theme.palette.info.main,
  fontSize: 14,
  fontWeight: 500,
  padding: "2px 8px",
  borderRadius: "20px",
  marginRight: theme.spacing(1),
  marginBottom: theme.spacing(1),
  alignItems: "center",
}));
export const CustomCategoryDialog = styled(Dialog)({
  "& .MuiDialog-paper": {
    width: "400px",
    borderRadius: 10,
  },
});

export const CustomDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    width: "400px",
    borderRadius: 10,
  },
}));

export const CustomConfirmDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": { width: "400px", borderRadius: 10, padding: "10px" },
}));

export const ActionIconBtn = styled(IconButton)<ActionIconBtnProps>(
  ({ theme, isEdit }) => ({
    backgroundColor: isEdit
      ? theme.palette.success.main
      : theme.palette.error.main,
    color: "white",
    borderRadius: "10px",
    padding: "6px",
    [theme.breakpoints.down("sm")]: {
      padding: "4px",
    },
    "&:hover": {
      backgroundColor: isEdit
        ? theme.palette.success.light
        : theme.palette.error.light,
    },
  })
);

export const CustomCardActionArea = styled(CardActionArea)(({ theme }) => ({
  [`&:hover .${cardActionAreaClasses.focusHighlight}`]: {
    opacity: "0 !important",
  },
  [`&.${cardActionAreaClasses.focusVisible} .${cardActionAreaClasses.focusHighlight}`]:
    {
      opacity: "0 !important",
    },
}));

export const CustomCreateBtn = styled(Button)<CustomCreateBtnProps>(
  ({ theme }) => ({
    borderRadius: "20px",
    padding: "8px 16px",
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.text.secondary,
    display: "flex",
    alignItems: "center",
    gap: "8px",
    "&:hover": {
      backgroundColor: theme.palette.secondary.dark,
    },
  })
);

export const StatusChip = styled(Chip)(({ theme, status }) => ({
  borderRadius: 4,
  padding: "0 4px",
  height: 24,
  fontWeight: 500,
  fontSize: "0.7rem",
  backgroundColor:
    status === "ACTIVE"
      ? "#D1F5D3"
      : status === "NOT ACTIVE"
      ? "#F8D7DA"
      : theme.palette.warning.main, // Fallback
  color:
    status === "ACTIVE"
      ? theme.palette.success.main
      : status === "NOT ACTIVE"
      ? theme.palette.error.main
      : theme.palette.warning.contrastText,
  "&:hover": {
    filter: "brightness(0.95)",
  },
}));

export const DashboardPaperCard = styled(Card)({
  borderRadius: 3,
  height: "100%",
  background: "#fff",
  position: "relative",
  boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.08)",
  width: "100%",
  paddingLeft: 2,
});

export const CustomTableCell = styled(TableCell)({
  background: "#f5f5f5",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: 16,
  padding: "1rem",
});

export const BodyTableCell = styled(TableCell)({
  borderRight: "1px solid #ddd",
});

// export const EngagementIndicator = styled(LinearProgress, {
//   shouldForwardProp: (prop) => prop !== "value",
// })<{ value: number }>(({ theme, value }) => {
//   let color: any;
//   if (value < 30) color = theme.palette.error.main;
//   else if (value < 60) color = theme.palette.warning.main;
//   else color = theme.palette.success.main;

//   return {
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: alpha(color, 0.2),
//     "& .MuiLinearProgress-bar": {
//       backgroundColor: color,
//     },
//   };
// });

export const FilterPanel = styled(Collapse)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
  backgroundColor: alpha(theme.palette.background.paper, 0.7),
  borderRadius: theme.shape.borderRadius,
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
}));

export const EngagementChip = styled(Chip)(({ theme }) => ({
  fontWeight: "bold",
  height: 24,
  fontSize: "0.75rem",
  "&.high": {
    backgroundColor: alpha(theme.palette.success.main, 0.2),
    color: theme.palette.success.dark,
  },
  "&.medium": {
    backgroundColor: alpha(theme.palette.warning.main, 0.2),
    color: theme.palette.warning.dark,
  },
  "&.low": {
    backgroundColor: alpha(theme.palette.error.main, 0.2),
    color: theme.palette.error.dark,
  },
}));

export const ReportStatusChip = styled(Chip)<{ status: string }>(
  ({ theme, status }) => ({
    fontWeight: 500,
    fontSize: "0.75rem",
    backgroundColor:
      status.toLowerCase() === "approved"
        ? alpha(theme.palette.success.main, 0.2)
        : status.toLowerCase() === "rejected"
        ? alpha(theme.palette.error.main, 0.2)
        : alpha(theme.palette.warning.main, 0.2),
    color:
      status.toLowerCase() === "approved"
        ? theme.palette.success.dark
        : status.toLowerCase() === "rejected"
        ? theme.palette.error.dark
        : theme.palette.warning.dark,
    height: 24,
  })
);

export const ReportedIdeaDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: "10px",
    width: "100%",
    maxWidth: "550px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    overflow: "hidden",
  },
}));

export const ReportedIdeaSectionLabel = styled(Typography)(({ theme }) => ({
  fontSize: "0.75rem",
  fontWeight: 500,
  color: theme.palette.mode === "dark" ? "#94A3B8" : "#64748B",
  marginBottom: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "0.5px",
}));

export const ReportedIdeaCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: "8px",
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#F8FAFC",
  border: `1px solid ${theme.palette.mode === "dark" ? "#2D3748" : "#E2E8F0"}`,
  marginBottom: theme.spacing(3),
  marginTop: theme.spacing(1),
}));

export const SortFilterChip = styled(Chip)(({ theme }) => ({
  fontWeight: "bold",
  backgroundColor: alpha(theme.palette.secondary.light, 0.2),
  color: theme.palette.secondary.dark,
  "& .MuiChip-deleteIcon": {
    color: "secondary.main",
  },
}));
