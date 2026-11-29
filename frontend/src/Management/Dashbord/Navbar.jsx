import React from "react";
import { NavLink, Link, Outlet } from "react-router-dom";

function Navbar() {
  return (
    <div className="d-flex vh-100 w-100 overflow-hidden">
      {/* Left Sidebar (stays visible on all screens) */}
      <aside
        className="d-flex flex-column justify-content-between h-100 border-end bg-white flex-shrink-0"
        style={{ width: "220px" }}
      >
        <div>
          <div
            className="p-3 border-bottom d-flex align-items-center"
            style={{ height: "60px" }}
          >
            <Link className="navbar-brand fw-bold m-0" to="/">
              ClickAttend
            </Link>
          </div>

          <ul className="nav flex-column p-2 gap-1">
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
            <li className="nav-item border-bottom">
              <NavLink className="nav-link" to="/management/dept-subject">
                Dept-Subject
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="p-3">
          <button
            type="button"
            className="btn w-100 d-flex align-items-center justify-content-center gap-2 rounded-3"
            style={{
              border: "1.5px solid black",
              color: "red",
            }}
          >
            <span>user login</span>
          </button>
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