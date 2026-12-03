import React from "react";
import { NavLink, Link, Outlet } from "react-router-dom";
import Logout from "../../auth/Logout";

function Navbar() {
  return (
    <div className="d-flex vh-100 w-100 overflow-hidden">
      {/* Left Sidebar (stays visible on all screens) */}
      <aside
        className="d-flex flex-column justify-content-between h-100 border-end bg-white flex-shrink-0"
        style={{ width: "220px" }}
      >
        <div>
          <div className="px-3 py-3 border-bottom d-flex align-items-center gap-2 bg-light">
            <img
              src="/favicon.png"
              alt="ClickAttend logo"
              className="rounded-3 flex-shrink-0"
              style={{ width: "40px", height: "28px", objectFit: "contain" }}
            />
            <span className="fw-bold fs-5 text-dark">ClickAttend</span>
          </div>

          <ul className="nav flex-column p-2 gap-1">
            <li className="nav-item border-bottom">
              <NavLink className="nav-link" to="/management/dept-subject">
                Dept-Subject
              </NavLink>
            </li>
            <li className="nav-item border-bottom">
              <NavLink className="nav-link" to="/management/students">
                Students
              </NavLink>
            </li>
            <li className="nav-item border-bottom">
              <NavLink className="nav-link" to="/management/teachers">
                Teachers
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="p-3">
          <Logout />
        </div>
      </aside>

      <div className="d-flex flex-column flex-grow-1 h-100 overflow-hidden bg-white">
        <div
          className="d-flex align-items-center justify-content-between w-100 px-3 bg-white border-bottom flex-shrink-0"
          style={{ height: "60px" }}
        >
          <h4 className="m-0">Display Board</h4>
        </div>

        <main className="flex-grow-1 overflow-auto p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Navbar;