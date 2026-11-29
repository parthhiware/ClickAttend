import { useContext, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const dashboardRoutes = {
    student: "/student",
    teacher: "/teacher",
    management: "/management",
};

export default function ProtectedRoute({ allowedRoles }) {
    const { userData, isAuthenticated } = useContext(AuthContext);

    // User is not logged in
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // User is logged in but doesn't have permission
    if (!allowedRoles.includes(userData.role)) {
        return (
            <Navigate
                to={dashboardRoutes[userData.role] || "/login"}
                replace
            />
        );
    }

    return <Outlet />;
}
