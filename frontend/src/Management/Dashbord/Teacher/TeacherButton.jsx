import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

export default function TeacherButton() {
  const navigate = useNavigate();

  const btnSx = {
    width: "340px",
    height: "72px",
    borderRadius: "18px",
    boxShadow: "none",
    fontWeight: 600,
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center h-100">
      <div className="mb-4">
        <Button
          variant="contained"
          onClick={() => navigate("/management/teachers/add")}
          sx={btnSx}
        >
          ADD Teacher
        </Button>
      </div>

      <div className="mb-4">
        <Button
          variant="contained"
          onClick={() => navigate("/management/teachers/update")}
          sx={btnSx}
        >
          UPDATE Teacher
        </Button>
      </div>

      <div>
        <Button
          variant="contained"
          onClick={() => navigate("/management/teachers/delete")}
          sx={btnSx}
        >
          DELETE Teacher
        </Button>
      </div>
    </div>
  );
}