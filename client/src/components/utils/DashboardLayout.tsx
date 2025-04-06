import React, { useState } from "react";
import {
  AppBar,
  Box,
  CssBaseline,
  IconButton,
  Toolbar,
  Typography,
  Avatar,
  ListItemIcon,
  ListItemText,
  MenuList,
  MenuItem,
  Divider,
  Menu,
  useTheme,
  Container,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import PersonIcon from "@mui/icons-material/Person";
import DynamicFeedIcon from "@mui/icons-material/DynamicFeed";
import LogoutIcon from "@mui/icons-material/Logout";

import {
  adminNavItems,
  coordinatorNavItems,
  managerNavItems,
  staffNavItems,
} from "../../constants/navItems";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../stores/useAuthStore";
import { getUserRole } from "../../utils/userRoles";
import useAuth from "../../hooks/useAuth";
import logo from "../../assets/logoipsum-357.svg";
import useAdmin from "../../hooks/useAdmin";
import { useDepartment } from "../../hooks/departments/useDepartment";
import { useDepartmentStore } from "../../stores/useDepartmentsStore";
import { useUserStore } from "../../stores/useUserStore";

//const drawerWidth = 220;

type DashboardLayoutProps = {
  children: React.ReactNode;
};

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(
    null
  );
  const showProfileMenu = Boolean(anchorEl);
  const { user } = useAuthStore();
  const { logout } = useAuth();
  const theme = useTheme();

  const handleLogout = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      await logout();
      navigate("/login");
    } catch (err: any) {
      console.log(err);
    }
  };

  // const handleDrawerToggle = () => {
  //   setMobileOpen(!mobileOpen);
  // };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const navigate = useNavigate();
  const location = useLocation();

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

  // const drawer = (
  //   <Box sx={{ width: drawerWidth, p: 2, marginTop: "4rem" }}>
  //     <NavList>
  //       {getNavItems().map((navItem) => {
  //         return (
  //           <ListItem disablePadding key={`${navItem.text}-${navItem.link}`}>
  //             <NavItemBtn
  //               onClick={() => {
  //                 navigate(navItem.link);
  //               }}
  //             >
  //               <ListItemIcon sx={{ minWidth: "auto", mb: 1 }}>
  //                 {" "}
  //                 <navItem.icon color="primary" />
  //               </ListItemIcon>
  //               <ListItemText primary={navItem.text} />
  //             </NavItemBtn>
  //           </ListItem>
  //         );
  //       })}
  //     </NavList>
  //   </Box>
  // );

  React.useEffect(() => { }, []);
  return (
    <React.Fragment>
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
              //onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: "none" } }}
            >
              <MenuIcon />
            </IconButton>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginRight: "8px",
                height: "50px",
                width: "50px",
                backgroundColor: "white",
                borderRadius: "50%",
                boxShadow: 1,
              }}
            >
              <img
                src={logo}
                alt="University Logo"
                style={{
                  height: "40px",
                  width: "40px",
                  objectFit: "contain",
                }}
              />
            </Box>
            <Typography variant="h5" fontWeight={600} color="text.main" marginLeft={1} marginRight={5}>
              University of Smith
            </Typography>
            <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
              {getNavItems()?.map((navItem) => (
                <Button
                  key={navItem.text}
                  onClick={() => navigate(navItem.link)}
                  sx={{
                    my: 2,
                    color: "white",
                    display: "block",
                    borderBottom: location.pathname === navItem.link ? '2px solid' : 'none',
                    borderRadius: 0,
                    '&:hover': {
                      backgroundColor: 'transparent',
                      borderBottom: location.pathname === navItem.link ? '2px solid' : 'none',
                    }
                  }}
                >
                  {navItem.text}
                </Button>
              ))}
            </Box>
            <Box display="flex" gap={2} alignItems="center">
              <Avatar alt="User" src="/static/images/avatar/2.jpg" />
              <Box display="flex" flexDirection="column" gap={0}>
                <Typography variant="body2" color="text.main">
                  {user?.role !== "ADMIN"
                    ? user?.fullname.substring(
                      0,
                      user?.fullname.indexOf(" ") + 1
                    )
                    : user?.fullname}
                </Typography>
                <Typography variant="body2" color="primary.dark">
                  {getUserRole(user?.role ?? "")}
                </Typography>
              </Box>
              <IconButton
                id="profile-menu-button"
                aria-controls={showProfileMenu ? "profile-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={showProfileMenu ? "true" : undefined}
                onClick={handleClick}
              >
                <ArrowDropDownIcon color="primary" />
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>
        <Box mt={8} py={4} width="100%">
          <Container>{children}</Container>
        </Box>

        {/* <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              backgroundColor: theme.palette?.primary.light,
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
              boxShadow: 5,
              width: drawerWidth,
              boxSizing: "border-box",
              overflowX: "hidden",
              backgroundColor: theme.palette?.primary?.light,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box> */}

        {/* <Box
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
        
      </Box> */}
        {/* Profile Menu */}
      </Box>
      <Menu
        open={showProfileMenu}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        id="profile-menu"
        aria-labelledby="profile-menu-button"
      >
        <MenuList>
          <MenuItem onClick={() => { navigate("/me"); }}>
            <ListItemIcon>
              <PersonIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>View Profile</ListItemText>
          </MenuItem>
          {user?.role === "STAFF" && (
            <MenuItem>
              <ListItemIcon
                onClick={() => {
                  navigate("/my-ideas");
                }}
              >
                <DynamicFeedIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>My Ideas</ListItemText>
            </MenuItem>
          )}{" "}
          <Divider />
          <MenuItem onClick={handleLogout}>
            <ListItemIcon>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Logout</ListItemText>
          </MenuItem>
        </MenuList>
      </Menu>
    </React.Fragment>
  );
};

export default DashboardLayout;
