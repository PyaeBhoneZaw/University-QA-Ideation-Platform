import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import Login from "./pages/Login";
import ProtectedRoute from "./protectedRoute/ProtectedRoute";
import theme from "./theme/theme";
import AdminDashBoard from "./pages/AdminDashBoard";
import StaffDashBoard from "./pages/StaffDashBoard";
import CoordinatorDashBoard from "./pages/CoordinatorDashBoard";
import ManagerDashBoard from "./pages/ManagerDashBoard";

const App = () => {
  const [user, setUser] = React.useState<User | null>(null);

  React.useEffect(() => {
    const registeredUser = localStorage.getItem("user");
    if (registeredUser) {
      setUser(JSON.parse(registeredUser));
    }
  }, []);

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
      <Router>
        <Routes>
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route
            path="/"
            element={
              <ProtectedRoute user={user}>{getDashboard()}</ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
