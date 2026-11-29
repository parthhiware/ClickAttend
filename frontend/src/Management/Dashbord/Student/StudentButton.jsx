import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../../../utils/client";

export default function StudentButton() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleAddStudent = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const { data } = await client.get("dashboard/management/map_sub_dept/");
      navigate("/management/students/add", { state: data });
    } catch (error) {
      setErrorMessage(
        error.response?.data?.detail ||
          error.message ||
          "Unable to load departments and subjects.",
      );
    } finally {
      setIsLoading(false);
    }
  };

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
          onClick={handleAddStudent}
          disabled={isLoading}
          sx={btnSx}
        >
          {isLoading ? "Loading..." : "ADD Student"}
        </Button>
      </div>

      {errorMessage && (
        <Alert severity="error" className="mb-4">
          {errorMessage}
        </Alert>
      )}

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