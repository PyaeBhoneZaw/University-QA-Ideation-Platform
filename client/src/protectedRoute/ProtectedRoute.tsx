import React from "react";
import { Navigate } from "react-router-dom";
import { UserRole } from "../types/user";

interface ProtectedRouteProps {
  user: {
    role: UserRole;
    [key: string]: any;
  } | null;
  children: React.ReactNode;
  requiredRole?: UserRole;
  allowedRoles?: UserRole[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  user,
  children,
  requiredRole,
  allowedRoles,
}) => {
  // Redirect to login if user is not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check required role if specified
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  // Check allowed roles if specified
  if (
    allowedRoles &&
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user.role)
  ) {
    return <Navigate to="/" replace />;
  }

  // Show components when authorized
  return <>{children}</>;
};

export default ProtectedRoute;
