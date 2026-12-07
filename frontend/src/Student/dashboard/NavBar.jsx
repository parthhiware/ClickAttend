// NavBar.jsx
import React from "react";
import Logout from "../../auth/Logout";
import "./NavBar.css";

function NavBar() {
  return (
    <nav className="app-navbar d-flex align-items-center justify-content-between w-100 bg-white border-bottom">
      <h4 className="app-navbar-title m-0">Display Board</h4>
      <div className="p-3">
        <Logout />
      </div>
    </nav>
  );
}

export default NavBar;