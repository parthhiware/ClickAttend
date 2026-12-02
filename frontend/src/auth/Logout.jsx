import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Logout.css";

export default function Logout() {
  const { handleLogout } = useContext(AuthContext);

  return (
    <button
      type="button"
      className="sidebar-logout-btn btn w-100 d-flex align-items-center justify-content-center gap-2 rounded-2"
      onClick={handleLogout}
    >
      <span>Logout</span>
    </button>
  );
}
