import {
  Box,
  Button,
  Chip,
  Link,
  List,
  ListItemButton,
  Paper,
  TextField,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import theme from "../theme/theme";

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
  borderRadius: 4,
  gap: 4,
  zIndex: 1,
  backgroundColor: "white",
  [theme.breakpoints.down("md")]: {
    width: "50%",
    padding: "3rem",
  },
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    padding: "3rem",
  },
}));
