import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./stores/useAuthStore";
import AdminDashBoard from "./pages/AdminDashBoard";
import StaffDashBoard from "./pages/staff/StaffDashBoard";
import CoordinatorDashBoard from "./pages/CoordinatorDashBoard";
import ManagerDashBoard from "./pages/ManagerDashBoard";
import Login from "./pages/Login";
import ProtectedRoute from "./protectedRoute/ProtectedRoute";
import theme from "./theme/theme";
import DashboardLayout from "./components/utils/DashboardLayout";
import RegisterAccount from "./components/admin/RegisterAccount";
import Planning from "./components/admin/Planning";
import MyIdeas from "./pages/staff/MyIdeas";
import IdeaDetails from "./pages/IdeaDetails";
import CategoryPage from "./pages/CategoryPage";
import TermsForm from "./components/terms/TermsForm";

const App = () => {
  const { user, session } = useAuthStore();

  const [isSessionExpired, setIsSessionExpired] = useState<boolean | null>(
    null
  );

  React.useEffect(() => {
    if (user && session && isSessionExpired === null) {
      const now = Date.now(); // Current timestamp
      const sessionExpirationTime = new Date(session.expiredAt).getTime();
      console.log("SESSION:", sessionExpirationTime);
      console.log("CURRENT TIME:", Date.now());
      if (isNaN(sessionExpirationTime)) {
        console.error("Invalid session expiration time:", session.expiredAt);
        return;
      }

      const sessionExpired = sessionExpirationTime < now;
      console.log("SESSION EXPIRED: ", sessionExpired);

      if (sessionExpired) {
        useAuthStore.getState().logout();
        setIsSessionExpired(true);
      } else {
        setIsSessionExpired(false);
      }
    }
  }, [user, session]);

  const getDashboard = () => {
    switch (user?.role) {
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
          <Route
            path="/login"
            element={
              user && session && !isSessionExpired ? (
                <Navigate to="/" />
              ) : (
                <Login />
              )
            }
          />

          <Route
            path="/"
            element={
              <DashboardLayout>
                <ProtectedRoute user={user}>
                  {isSessionExpired ? <Navigate to="/login" /> : getDashboard()}
                </ProtectedRoute>
              </DashboardLayout>
            }
          />

          <Route
            path="/planning"
            element={
              <DashboardLayout>
                <ProtectedRoute user={user} requiredRole="ADMIN">
                  <Planning />
                </ProtectedRoute>
              </DashboardLayout>
            }
          />

          <Route
            path="/register"
            element={
              <DashboardLayout>
                <ProtectedRoute user={user} requiredRole="ADMIN">
                  <RegisterAccount />
                </ProtectedRoute>
              </DashboardLayout>
            }
          />

          <Route
            path="/my-ideas"
            element={
              <DashboardLayout>
                <ProtectedRoute user={user} requiredRole="STAFF">
                  <MyIdeas />
                </ProtectedRoute>
              </DashboardLayout>
            }
          />
          <Route
            path={`/idea-details/:ideaId`}
            element={
              <DashboardLayout>
                <ProtectedRoute user={user}>
                  <IdeaDetails />
                </ProtectedRoute>
              </DashboardLayout>
            }
          />
          <Route
            path="/category"
            element={
              <DashboardLayout>
                <ProtectedRoute user={user} requiredRole="QA_MANAGER">
                  <CategoryPage />
                </ProtectedRoute>
              </DashboardLayout>
            }
          />
          <Route
            path="/terms"
            element={
              <DashboardLayout>
                <ProtectedRoute user={user} requiredRole="QA_MANAGER">
                  <TermsForm />
                </ProtectedRoute>
              </DashboardLayout>
            }
          />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
