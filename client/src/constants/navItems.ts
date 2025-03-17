import DashboardIcon from "@mui/icons-material/Dashboard";
import WorkspacesIcon from "@mui/icons-material/Workspaces";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SchoolIcon from "@mui/icons-material/School";
import FeedIcon from "@mui/icons-material/Feed";
import HomeIcon from "@mui/icons-material/Home";
import DynamicFeedIcon from "@mui/icons-material/DynamicFeed";
import CategoryIcon from "@mui/icons-material/Category";
import FactCheckIcon from "@mui/icons-material/FactCheck";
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
    icon: FeedIcon,
    text: "Ideas",
    link: "/ideas",
  },
  {
    icon: CategoryIcon,
    text: "Category",
    link: "/category",
  },
  {
    icon: FactCheckIcon,
    text: "Terms and Conditions",
    link: "/terms",
  },
];

export const coordinatorNavItems: NavItem[] = [
  {
    icon: DashboardIcon,
    text: "Dashboard",
    link: "/",
  },
  {
    icon: FeedIcon,
    text: "Ideas",
    link: "/ideas",
  },
  {
    icon: WorkspacesIcon,
    text: "Staff List",
    link: "/staff",
  },
];

export const staffNavItems: NavItem[] = [
  {
    icon: HomeIcon,
    text: "Home",
    link: "/",
  },
  {
    icon: DynamicFeedIcon,
    text: "My Ideas",
    link: "/my-ideas",
  },
];
