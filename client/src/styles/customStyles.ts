import {
  Box,
  Button,
  Chip,
  Link,
  List,
  ListItemButton,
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
