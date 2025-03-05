import {
  Box,
  Button,
  Chip,
  Dialog,
  Link,
  List,
  ListItemButton,
  OutlinedInput,
  Paper,
  TextField,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import theme from "../theme/theme";
import { Padding } from "@mui/icons-material";

export const Container = styled(Box)(({ theme }) => ({
  padding: "2.5rem",
}));

export const NavItem = styled(ListItemButton)(({ theme }) => ({
  textAlign: "center",
}));

export const NavList = styled(List)(({ theme }) => ({
  "& .MuiListItemText-primary": {
    fontSize: "14px",
  },
}));

export const NavItemBtn = styled(ListItemButton)(({ theme }) => ({
  display: "flex",
  //flexDirection: "column",
  alignItems: "center",
  //justifyContent: "center",
  //textAlign: "center",
  color: theme.palette?.primary.light,
  py: 2,
  gap: "0.5rem",
  borderRadius: "5px",
  "&:hover": {
    backgroundColor: theme.palette.secondary.light,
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

export const LoginOverlay = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0, 0, 0, 0.5)",
}));

export const LoadingOverlay = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
}));

export const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: 10,
  },
  "& .MuiInputBase-root": {},
}));

export const PasswordField = styled(OutlinedInput)(({ theme }) => ({
  borderRadius: 10,
}));

export const CustomCategoryDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": { width: "400px", borderRadius: 10 },
}));

export const CustomConfirmDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": { width: "400px", borderRadius: 10, padding: "10px" },
}));


