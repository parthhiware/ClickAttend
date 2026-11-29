import { useState } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import client from "../../../utils/client";

function getErrorMessage(error) {
  const responseData = error.response?.data;
  const message =
    typeof responseData === "string"
      ? responseData
      : responseData?.detail || responseData?.message;

  return typeof message === "string"
    ? message
    : error.message || "Unable to delete student.";
}

export default function DeleteStudent() {
  const [prn, setPrn] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleDeleteStudent = async () => {
    const rollNo = prn.trim();
    if (!rollNo || !/^\d+$/.test(rollNo)) {
      setErrorMessage("Enter a valid numeric PRN.");
      return;
    }

    setIsDeleting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const { data } = await client.delete(
        "dashboard/management/edit_users",
        {
          data: {
            role: "STUDENT",
            roll_no: rollNo,
          },
        },
      );
      setSuccessMessage(data.message || "Student deleted successfully.");
      setPrn("");
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h2 className="mb-3">Delete Student</h2>
      <div className="mb-3">
        <TextField
          id="student-delete-prn"
          label="PRN"
          variant="outlined"
          value={prn}
          onChange={(event) => setPrn(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              handleDeleteStudent();
            }
          }}
        />
      </div>
      <div>
        <Button
          variant="contained"
          onClick={handleDeleteStudent}
          disabled={isDeleting}
        >
          {isDeleting ? "Deleting..." : "Delete Student"}
        </Button>
      </div>
      {successMessage && (
        <Alert severity="success" className="mt-3">
          {successMessage}
        </Alert>
      )}
      {errorMessage && (
        <Alert severity="error" className="mt-3">
          {errorMessage}
        </Alert>
      )}
    </div>
  );
}
