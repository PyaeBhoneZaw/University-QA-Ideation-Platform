import Login from "../pages/Login";

interface RouteConfig {
  path: string;
  component: React.ReactNode;
  role?: string;
}

export const routes: RouteConfig[] = [
  { path: "/login", component: Login },
  {
    path: "/",
    component: <AdminDashBoard />,
    role: "admin",
  },
  {
    path: "/team",
    component: <TeamPage />,
    role: "admin",
  },
  {
    path: "/category",
    component: <CategoryPage />,
    role: "admin",
  },
  {
    path: "/planning",
    component: <PlanningPage />,
    role: "admin",
  },
  {
    path: "/register",
    component: <RegistrationPage />,
    role: "admin",
  },
  {
    path: "/staff-dashboard",
    component: <StaffDashBoard />,
    role: "staff",
  },
  {
    path: "/coordinator-dashboard",
    component: <CoordinatorDashBoard />,
    role: "coordinator",
  },
  {
    path: "/manager-dashboard",
    component: <ManagerDashBoard />,
    role: "manager",
  },
  { path: "*", component: <NotFoundPage /> }, // Catch-all for 404s
];
