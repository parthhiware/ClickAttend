import React from "react";
import { Outlet } from "react-router-dom";
import ManagementNavBar from "./ManagementNavBar";
import SideBar from "./SideBar";
import "./ManagementDashboardLayout.css";

function ManagementDashboardLayout() {
  return (
    <div className="management-dashboard-layout vh-100 w-100 overflow-hidden bg-white">
      <SideBar />
      <ManagementNavBar />
      <main className="management-dashboard-content">
        <Outlet />
      </main>
    </div>
  );
}

export default ManagementDashboardLayout;