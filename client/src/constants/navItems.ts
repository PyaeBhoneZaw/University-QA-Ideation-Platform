import DashboardIcon from "@mui/icons-material/Dashboard";
import WorkspacesIcon from "@mui/icons-material/Workspaces";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SchoolIcon from "@mui/icons-material/School";
import AnnouncementIcon from "@mui/icons-material/Announcement";
import HomeIcon from "@mui/icons-material/Home";
import DynamicFeedIcon from "@mui/icons-material/DynamicFeed";
import WidgetsIcon from "@mui/icons-material/Widgets";
import DescriptionIcon from "@mui/icons-material/Description";
import ApartmentIcon from "@mui/icons-material/Apartment";
import { LightbulbCircleRounded, SvgIconComponent } from "@mui/icons-material";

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
    text: "Staffs",
    link: "/team",
  },
  {
    icon: ApartmentIcon,
    text: "Departments",
    link: "/departments",
  },
  {
    icon: SchoolIcon,
    text: "Planning",
    link: "/planning",
  },
];

export const managerNavItems: NavItem[] = [
  {
    icon: HomeIcon,
    text: "Dashboard",
    link: "/",
  },

  {
    icon: WidgetsIcon,
    text: "Category",
    link: "/category",
  },
  {
    icon: DescriptionIcon,
    text: "Terms and Conditions",
    link: "/terms",
  },

  {
    icon: WorkspacesIcon,
    text: "Staff",
    link: "/staff",
  },

  {
    icon: LightbulbCircleRounded,
    text: "Ideas",
    link: "/ideas",
  },
];

export const coordinatorNavItems: NavItem[] = [
  {
    icon: HomeIcon,
    text: "Dashboard",
    link: "/",
  },
  {
    icon: AnnouncementIcon,
    text: "Announcement",
    link: "/announcement",
  },
  {
    icon: WorkspacesIcon,
    text: "Staff List",
    link: "/staff",
  },
  {
    icon: LightbulbCircleRounded,
    text: "Ideas",
    link: "/ideas",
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
