import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

export default function DeptSubButton() {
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
      <div>
        <Button
          variant="contained"
          onClick={() => navigate("/management/dept-subject/add")}
          sx={btnSx}
        >
          ADD Depat-Sub
        </Button>
      </div>
    </div>
  );
}