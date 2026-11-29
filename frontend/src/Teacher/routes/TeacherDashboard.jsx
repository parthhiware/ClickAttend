import React from "react";
import { Route, Outlet, useNavigate, useLocation } from "react-router-dom";
import TeacherNavbar from "../Dashbord/TeacherNav";
import Search from "../Dashbord/Search";
import VerticalScrollDemo from "../Dashbord/Table";
import More from "../Dashbord/More";
import Edit from "../Dashbord/Edit";

function TeacherLayout() {
  return (
    <div className="d-flex flex-column gap-3">
      <Search />
      <Outlet />
    </div>
  );
}

function TeacherTablePage() {
  const navigate = useNavigate();

  return (
    <VerticalScrollDemo
      onMoreClick={(row) => navigate("/teacher/more", { state: { student: row } })}
    />
  );
}

function TeacherMorePage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  return (
    <More
      student={state?.student}
      onClose={() => navigate("/teacher")}
      onUpdate={(student) => navigate("/teacher/edit", { state: { student } })}
    />
  );
}

export default function TeacherDashboard() {
  return (
    <Route element={<TeacherNavbar />}>
      <Route path="/teacher" element={<TeacherLayout />}>
        <Route index element={<TeacherTablePage />} />
        <Route path="more" element={<TeacherMorePage />} />
        <Route path="edit" element={<Edit />} />
      </Route>
    </Route>
  );
}