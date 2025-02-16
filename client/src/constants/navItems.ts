import DashboardIcon from "@mui/icons-material/Dashboard";
import WorkspacesIcon from "@mui/icons-material/Workspaces";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SchoolIcon from "@mui/icons-material/School";
import { SvgIconComponent } from "@mui/icons-material";
import { ReactNode } from "react";

type NavItem = {
  icon: SvgIconComponent;
  text: string;
  link: string;
};

export const adminNavItems: NavItem[] = [
  {
    icon: DashboardIcon,
    text: "Dashboard",
    link: "/",
  },
  {
    icon: WorkspacesIcon,
    text: "Team",
    link: "/team",
  },
  {
    icon: SchoolIcon,
    text: "Planning",
    link: "/planning",
  },
  {
    icon: PersonAddIcon,
    text: "Registration",
    link: "/register",
  },
];

export const managerNavItems: NavItem[] = [
  {
    icon: DashboardIcon,
    text: "Dashboard",
    link: "/",
  },
  {
    icon: WorkspacesIcon,
    text: "Departments",
    link: "/departments",
  },
];
