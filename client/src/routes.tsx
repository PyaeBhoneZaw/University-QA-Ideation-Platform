import React from "react";
import { Navigate } from "react-router-dom";

// Page imports
import AdminDashBoard from "./pages/AdminDashBoard";
import StaffDashBoard from "./pages/staff/StaffDashBoard";
import CoordinatorDashBoard from "./pages/CoordinatorDashBoard";
import ManagerDashBoard from "./pages/ManagerDashBoard";
import IdeaDetails from "./pages/IdeaDetails";
import CategoryPage from "./pages/CategoryPage";
import MyIdeas from "./pages/staff/MyIdeas";
import Planning from "./components/admin/Planning";
import TermsForm from "./components/terms/TermsForm";
import IdeaSubmissions from "./pages/IdeaSubmissions";
import StaffListPage from "./pages/StaffListPage";
import { UserRole } from "./types/user";
import DepartmentPage from "./pages/DepartmentPage";
import IdeaListingsTable from "./pages/ManagerIdeaListings";
import ReportedIdeasTable from "./pages/ReportedIdeaTable";
import QAManagerDashboard from "./pages/Dashboard";
import Profile from "./components/utils/Profile";

// Route definition type
export interface AppRoute {
  path: string;
  element: React.ReactNode;
  requiredRole?: UserRole;
  allowedRoles?: UserRole[];
}

// Dashboard selector based on role
export const getDashboard = (role: UserRole): React.ReactElement => {
  switch (role) {
    case "ADMIN":
      return <AdminDashBoard />;
    case "STAFF":
      return <StaffDashBoard />;
    case "QA_COOR":
      return <CoordinatorDashBoard />;
    case "QA_MANAGER":
      return <ManagerDashBoard />;
    default:
      return <Navigate to="/login" />;
  }
};

// Define all protected routes
export const getRoutes = (
  isSessionExpired: boolean | null,
  userRole: UserRole
): AppRoute[] => [
  {
    path: "/",
    element: isSessionExpired ? (
      <Navigate to="/login" />
    ) : (
      getDashboard(userRole)
    ),
  },
  {
    path: "/planning",
    element: <Planning />,
    requiredRole: "ADMIN",
  },

  {
    path: "/team",
    element: <StaffListPage />,
    requiredRole: "ADMIN",
  },
  {
    path: "/departments",
    element: <DepartmentPage />,
    requiredRole: "ADMIN",
  },
  {
    path: "/my-ideas",
    element: <MyIdeas />,
    requiredRole: "STAFF",
  },
  {
    path: "/ideas/:ideaId",
    element: <IdeaDetails />,
  },
  {
    path: "/category",
    element: <CategoryPage />,
    requiredRole: "QA_MANAGER",
  },
  {
    path: "/terms",
    element: <TermsForm />,
    requiredRole: "QA_MANAGER",
  },
  {
    path: "/ideas",
    element: <IdeaSubmissions />,
    allowedRoles: ["ADMIN", "QA_COOR", "QA_MANAGER"],
  },

  {
    path: "/dashboard",
    element: <QAManagerDashboard />,
    allowedRoles: ["QA_MANAGER"],
  },
  {
    path: "/me",
    element: <Profile />,
    //allowedRoles: ["ADMIN", "QA_COOR", "QA_MANAGER", "STAFF"],
  },
];
