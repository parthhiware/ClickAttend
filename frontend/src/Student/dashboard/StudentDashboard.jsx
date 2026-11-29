import React from "react";
import Sidebar from "./SideBar";
import NavBar from "./NavBar";
import AttendanceCardsSheet from "./AttendanceCardsSheet";
import "./StudentDashboard.css";

export default function StudentDashboard() {
  return (
    <div className="student-dashboard-layout vh-100 w-100 overflow-hidden bg-white">
      <Sidebar />
      <NavBar />
      <AttendanceCardsSheet />
    </div>
  );
}