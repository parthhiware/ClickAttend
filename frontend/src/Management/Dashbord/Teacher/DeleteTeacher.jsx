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
    : error.message || "Unable to delete teacher.";
}

export default function DeleteTeacher() {
  const [email, setEmail] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleDeleteTeacher = async () => {
    const teacherEmail = email.trim();
    if (!teacherEmail) {
      setErrorMessage("Enter a teacher email.");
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
            role: "TEACHER",
            email: teacherEmail,
          },
        },
      );
      setSuccessMessage(data.message || "Teacher deleted successfully.");
      setEmail("");
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h2 className="mb-3">Delete Teacher</h2>
      <div className="mb-3">
        <TextField
          id="teacher-delete-email"
          label="Teacher Email"
          type="email"
          variant="outlined"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              handleDeleteTeacher();
            }
          }}
        />
      </div>
      <div>
        <Button
          variant="contained"
          onClick={handleDeleteTeacher}
          disabled={isDeleting}
        >
          {isDeleting ? "Deleting..." : "Delete Teacher"}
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
