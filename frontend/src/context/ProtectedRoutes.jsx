import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const dashboardRoutes = {
  student: "/student",
  teacher: "/teacher",
  management: "/management",
};

export default function ProtectedRoute({ allowedRoles }) {
  const { userData, isAuthenticated, loading } = useContext(AuthContext);

  if (loading) { // imp to check if the session restoration is still in progress otherwise it will redirect to login page even if the user is logged in
    return <div>Restoring session...</div>;
  }

  // User is not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // User is logged in but doesn't have permission
  if (!allowedRoles.includes(userData.role)) {
    return <Navigate to={dashboardRoutes[userData.role] || "/login"} replace />;
  }

  return <Outlet />;
}
