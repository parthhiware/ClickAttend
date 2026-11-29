import React from "react";
import { Route, Navigate } from "react-router-dom";
import Navbar from "../Dashbord/Navbar";
import StudentRoute from "./StudentRoute";
import TeacherRoute from "./TeacherRoute";
import DeptSubRoute from "./DeptSubRoute";

export default function ManagementDashboard() {
  return (
    <>
      <Route path="/management" element={<Navigate to="/management/dept_subject" replace />} />

      <Route element={<Navbar />}>
        <Route path="/management/students/*" element={<StudentRoute />} />
        <Route path="/management/teachers/*" element={<TeacherRoute />} />
        <Route path="/management/dept-subject/*" element={<DeptSubRoute />} />
      </Route>
    </>
  );
}