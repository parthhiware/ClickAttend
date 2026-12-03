import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import Logout from "../../auth/Logout";
import "./SideBar.css";

function SideBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="Open sidebar"
        onClick={() => setIsOpen(true)}
        className="management-sidebar-toggle btn d-md-none position-fixed top-0 start-0 d-flex align-items-center justify-content-center border-0 bg-transparent"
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
          className="management-sidebar-backdrop d-md-none position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`management-sidebar d-flex flex-column justify-content-between border-end bg-white ${
          isOpen ? "open" : ""
        }`}
      >
        <div>
          <div className="management-sidebar-header p-3 border-bottom d-flex align-items-center justify-content-between">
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
                to="/management/dept-subject"
                onClick={() => setIsOpen(false)}
              >
                Dept-Subject
              </NavLink>
            </li>
            <li className="nav-item border-bottom">
              <NavLink
                className="nav-link"
                to="/management/students"
                onClick={() => setIsOpen(false)}
              >
                Students
              </NavLink>
            </li>
            <li className="nav-item border-bottom">
              <NavLink
                className="nav-link"
                to="/management/teachers"
                onClick={() => setIsOpen(false)}
              >
                Teachers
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
