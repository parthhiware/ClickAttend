import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

export default function StudentButton() {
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
          onClick={() => navigate("/management/students/add")}
          sx={btnSx}
        >
          ADD Student
        </Button>
      </div>

      <div className="mb-4">
        <Button
          variant="contained"
          onClick={() => navigate("/management/students/update")}
          sx={btnSx}
        >
          UPDATE Student
        </Button>
      </div>

      <div>
        <Button
          variant="contained"
          onClick={() => navigate("/management/students/delete")}
          sx={btnSx}
        >
          DELETE Student
        </Button>
      </div>
    </div>
  );
}