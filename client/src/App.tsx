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
import DashboardLayout from "./components/utils/DashboardLayout";
import ProtectedRoute from "./protectedRoute/ProtectedRoute";
import Login from "./pages/Login";
import theme from "./theme/theme";

import { UserRole } from "./types/user";
import { getRoutes } from "./routes";
import { checkSessionExpiration } from "./utils/authUtils";
import PageNotFound from "./pages/PageNotFound";

const App = () => {
  const { user, session } = useAuthStore();
  const [isSessionExpired, setIsSessionExpired] = useState<boolean | null>(
    null
  );

  // Check if session is expired
  useEffect(() => {
    if (user && session && isSessionExpired === null) {
      const sessionExpired = checkSessionExpiration(session.expiredAt);

      if (sessionExpired) {
        useAuthStore.getState().logout();
        setIsSessionExpired(true);
      } else {
        setIsSessionExpired(false);
      }
    }
  }, [user, session, isSessionExpired]);

  // Get routes configuration
  const routes = getRoutes(isSessionExpired, user?.role as UserRole);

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
          {/* Login Route */}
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
            path="/*"
            element={user && session && !isSessionExpired && <PageNotFound />}
          />

          {/* Protected Routes */}
          {routes.map((route: any) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <DashboardLayout>
                  <ProtectedRoute
                    user={user}
                    requiredRole={route.requiredRole}
                    allowedRoles={route.allowedRoles}
                  >
                    {route.element}
                  </ProtectedRoute>
                </DashboardLayout>
              }
            />
          ))}

          {/* 404 Route */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
