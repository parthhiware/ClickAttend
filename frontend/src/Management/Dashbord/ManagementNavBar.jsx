import React from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";
import Logout from "../../auth/Logout";
import "./ManagementNavBar.css";

function NavBar() {
  const navigate = useNavigate();

  return (
    <nav className="management-navbar d-flex align-items-center w-100 bg-white border-bottom">
      <Button
        type="button"
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mr: 2, textTransform: "none", whiteSpace: "nowrap" }}
      >
        Back
      </Button>
      <h4 className="management-navbar-title m-0">Display Board</h4>
      <div className="ms-auto">
        <Logout />
      </div>
    </nav>
  );
}

export default NavBar;
