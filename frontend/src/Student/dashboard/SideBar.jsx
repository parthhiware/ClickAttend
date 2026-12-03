// SideBar.jsx
import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import Logout from "../../auth/Logout";
import "./SideBar.css";

function SideBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* 3-Line Hamburger Button (Mobile Only) */}
      <button
        type="button"
        aria-label="Open sidebar"
        onClick={() => setIsOpen(true)}
        className="sidebar-toggle-btn btn d-md-none position-fixed top-0 start-0 d-flex align-items-center justify-content-center border-0 bg-transparent"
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

      {/* Dark Backdrop when Sidebar is open on Mobile */}
      {isOpen && (
        <div
          className="sidebar-backdrop d-md-none position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Panel */}
      <aside
        className={`student-sidebar d-flex flex-column justify-content-between border-end bg-white ${
          isOpen ? "open" : ""
        }`}
      >
        <div>
          <div className="sidebar-header p-3 border-bottom d-flex align-items-center justify-content-between">
            <div className="px-3 py-3 border-bottom d-flex align-items-center gap-2 bg-light">
              <img
                src="/favicon.png"
                alt="ClickAttend logo"
                className="rounded-3 flex-shrink-0"
                style={{ width: "40px", height: "28px", objectFit: "contain" }}
              />
              <span className="fw-bold fs-5 text-dark">ClickAttend</span>
            </div>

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
                to="/student"
                onClick={() => setIsOpen(false)}
              >
                Sheet
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="p-3">
          <Logout />
        </div>
      </aside>
    </>
  );
}

export default SideBar;
