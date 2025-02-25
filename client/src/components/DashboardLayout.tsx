import React, { useState } from "react";
import {
  AppBar,
  Box,
  CssBaseline,
  Drawer,
  IconButton,
  Toolbar,
  Typography,
  Avatar,
  ListItemIcon,
  ListItemText,
  ListItem,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { NavItemBtn, NavList } from "../styles/customStyles";

import {
  adminNavItems,
  coordinatorNavItems,
  managerNavItems,
  staffNavItems,
} from "../constants/navItems";
import theme from "../theme/theme";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/useAuthStore";
import { getUserRole } from "../utils/userRoles";

const drawerWidth = 220;

type DashboardLayoutProps = {
  children: React.ReactNode;
};

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const { user } = useAuthStore();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navigate = useNavigate();

  const getNavItems = () => {
    switch (user?.role) {
      case "ADMIN":
        return adminNavItems;
      case "QA_MANAGER":
        return managerNavItems;
      case "QA_COOR":
        return coordinatorNavItems;
      case "STAFF":
        return staffNavItems;
      default:
        return [];
    }
  };

  const drawer = (
    <Box sx={{ width: drawerWidth, p: 2, marginTop: "4rem" }}>
      <NavList>
        {getNavItems().map((navItem) => {
          return (
            <ListItem disablePadding key={`${navItem.text}-${navItem.link}`}>
              <NavItemBtn
                onClick={() => {
                  navigate(navItem.link);
                }}
              >
                <ListItemIcon sx={{ minWidth: "auto", mb: 1 }}>
                  {" "}
                  <navItem.icon color="primary" />
                </ListItemIcon>
                <ListItemText primary={navItem.text} />
              </NavItemBtn>
            </ListItem>
          );
        })}
      </NavList>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      <AppBar
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
        color="secondary"
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            LOGO
          </Typography>
          <Box display="flex" gap={2} alignItems="center">
            <Avatar alt="User" src="/static/images/avatar/2.jpg" />
            <Box display="flex" flexDirection="column" gap={0}>
              <Typography variant="body2" color="text.main">
                {user?.role !== "ADMIN"
                  ? user?.fullname.substring(0, user?.fullname.indexOf(" ") + 1)
                  : user?.fullname}
              </Typography>
              <Typography variant="body2" color="primary.dark">
                {getUserRole(user?.role)}
              </Typography>
            </Box>
            <IconButton>
              <ArrowDropDownIcon color="secondary" />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              backgroundColor: theme.palette?.secondary.light,
            },
          }}
        >
          {drawer}
        </Drawer>

        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              overflowX: "hidden",
              backgroundColor: theme.palette?.secondary.light,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,

          width: { md: `calc(100% - ${drawerWidth}px)` },
          maxWidth: "100%",
          mt: { xs: 8, md: 10 },
          ml: { md: `${drawerWidth}px` },
          transition: (theme) =>
            theme.transitions.create("margin", {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default DashboardLayout;
