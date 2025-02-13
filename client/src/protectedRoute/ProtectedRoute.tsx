import React from "react";
import { Navigate } from "react-router-dom";

interface RouteConfig {
  user: any;
  children: React.ReactNode;
  requiredRole?: string;
}

const ProtectedRoute = ({ user, children, requiredRole }: RouteConfig) => {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/404" replace />;
  }
  return <>{children}</>;
};

export default ProtectedRoute;
