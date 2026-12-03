import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ManagementDashboardLayout from "../Dashbord/ManagementDashboardLayout";
import StudentRoute from "./StudentRoute";
import TeacherRoute from "./TeacherRoute";
import DeptSubRoute from "./DeptSubRoute";

export default function ManagementDashboard() {
  return (
    <Routes>
      <Route element={<ManagementDashboardLayout />}>
        <Route index element={<Navigate to="dept-subject" replace />} /> {/* Default route for management dashboard */}
        <Route path="dept-subject/*" element={<DeptSubRoute />} />
        <Route path="students/*" element={<StudentRoute />} />
        <Route path="teachers/*" element={<TeacherRoute />} />
      </Route>
    </Routes>
  );
}