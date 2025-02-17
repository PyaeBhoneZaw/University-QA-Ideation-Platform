import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { duration, ThemeProvider } from "@mui/material/styles";
import Login from "./pages/Login";
import ProtectedRoute from "./protectedRoute/ProtectedRoute";
import theme from "./theme/theme";
import AdminDashBoard from "./pages/AdminDashBoard";
import StaffDashBoard from "./pages/StaffDashBoard";
import CoordinatorDashBoard from "./pages/CoordinatorDashBoard";
import ManagerDashBoard from "./pages/ManagerDashBoard";
import Navbar from "./components/Navbar";
import DashboardLayout from "./components/DashboardLayout";
import RegisterAccount from "./components/RegisterAccount";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./stores/useAuthStore";

const App = () => {
  // const [user, setUser] = React.useState<User | null>(null);
  const { user } = useAuthStore();

  // React.useEffect(() => {
  //   const registeredUser = user;
  //   if (registeredUser) {
  //     setUser(JSON.parse(registeredUser));
  //   }
  // }, []);

  const getDashboard = () => {
    switch (user?.role) {
      case "admin":
        return <AdminDashBoard />;
      case "staff":
        return <StaffDashBoard />;
      case "coordinator":
        return <CoordinatorDashBoard />;
      case "manager":
        return <ManagerDashBoard />;
      default:
        return <Navigate to="/login" />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Toaster
        position="top-right"
        gutter={4}
        toastOptions={{
          duration: 5000,
          removeDelay: 1000,
        }}
      />
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={
              <DashboardLayout user={user}>
                <ProtectedRoute user={user}>{getDashboard()}</ProtectedRoute>
              </DashboardLayout>
            }
          />
          <Route
            path="/register"
            element={
              <DashboardLayout user={user}>
                <ProtectedRoute user={user} requiredRole="admin">
                  <RegisterAccount />
                </ProtectedRoute>
              </DashboardLayout>
            }
          ></Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
