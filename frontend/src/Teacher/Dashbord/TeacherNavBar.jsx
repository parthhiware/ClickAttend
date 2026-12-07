import React from "react";
import Logout from "../../auth/Logout";

export default function TeacherNavBar() {
  return (
    <nav className="teacher-navbar d-flex align-items-center justify-content-between w-100 bg-white border-bottom">
      <h4 className="m-0">Display Board</h4>
      <div className="p-3">
        <Logout />
      </div>
    </nav>
  );
}
