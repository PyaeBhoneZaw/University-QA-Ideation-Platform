import DashboardIcon from "@mui/icons-material/Dashboard";
import WorkspacesIcon from "@mui/icons-material/Workspaces";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SchoolIcon from "@mui/icons-material/School";
import AnnouncementIcon from "@mui/icons-material/Announcement";
import WidgetsIcon from '@mui/icons-material/Widgets';
import { ReactNode } from "react";
import { SvgIconComponent } from "@mui/icons-material";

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
    icon: WidgetsIcon,
    text: "Category",
    link: "/category",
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

export const coordinatorNavItems: NavItem[] = [
  {
    icon: DashboardIcon,
    text: "Dashboard",
    link: "/",
  },
  {
    icon: AnnouncementIcon,
    text: "Announcement",
    link: "/",
  },
  {
    icon: WorkspacesIcon,
    text: "Staff List",
    link: "/staff",
  },
];

export const staffNavItems: NavItem[] = [
  {
    icon: DashboardIcon,
    text: "Dashboard",
    link: "/",
  },
];
