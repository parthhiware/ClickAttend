import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const dashboardRoutes = {
  STUDENT: "/student",
  TEACHER: "/teacher",
  MANAGEMENT: "/management",
};

export function GuestRoute() {
  const { userData, isAuthenticated, loading } = useContext(AuthContext);

  if (loading) {
    return <div>Restoring session...</div>;
  }

  if (isAuthenticated) {
    return (
      <Navigate
        to={dashboardRoutes[userData?.role] || "/login"}
        replace
      />
    );
  }

  return <Outlet />;
}

export default function ProtectedRoute({
  allowedRoles,
  redirectToDashboard = false,
}) {
  const { userData, isAuthenticated, loading } = useContext(AuthContext);

  if (loading) {
    return <div>Restoring session...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (redirectToDashboard) {
    return (
      <Navigate
        to={dashboardRoutes[userData?.role] || "/login"}
        replace
      />
    );
  }

  if (!allowedRoles.includes(userData?.role)) {
    return <Navigate to={dashboardRoutes[userData?.role] || "/login"} replace />;
  }

  return <Outlet />;
}
