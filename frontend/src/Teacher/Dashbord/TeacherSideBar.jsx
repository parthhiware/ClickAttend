import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function TeacherSideBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="Open sidebar"
        onClick={() => setIsOpen(true)}
        className="teacher-sidebar-toggle btn d-md-none position-fixed top-0 start-0 d-flex align-items-center justify-content-center border-0 bg-transparent"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {isOpen && (
        <div
          className="teacher-sidebar-backdrop d-md-none position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`teacher-sidebar d-flex flex-column justify-content-between border-end bg-white ${
          isOpen ? "open" : ""
        }`}
      >
        <div>
          <div className="teacher-sidebar-header p-3 border-bottom d-flex align-items-center justify-content-between">
            <Link
              className="navbar-brand fw-bold m-0"
              to="/"
              onClick={() => setIsOpen(false)}
            >
              ClickAttend
            </Link>

            <button
              type="button"
              aria-label="Close sidebar"
              className="btn-close d-md-none"
              onClick={() => setIsOpen(false)}
            />
          </div>

          <ul className="nav flex-column p-2 gap-1">
            <li className="nav-item border-bottom">
              <NavLink
                className="nav-link"
                to="/teacher/sheet"
                onClick={() => setIsOpen(false)}
              >
                Attendance
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="p-3">
          <button
            type="button"
            className="teacher-sidebar-login-btn btn w-100 d-flex align-items-center justify-content-center gap-2 rounded-3"
          >
            <span>user login</span>
          </button>
        </div>
      </aside>
    </>
  );
}
