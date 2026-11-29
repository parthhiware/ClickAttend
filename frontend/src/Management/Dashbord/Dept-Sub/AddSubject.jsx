import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import client from "../../../utils/client";

export default function AddSubject() {
  const [subjectName, setSubjectName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleAddSubject = async () => {
    const name = subjectName.trim();
    if (!name) {
      setErrorMessage("Please enter a subject name.");
      return;
    }

    setIsSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const { data } = await client.post("dashboard/management/add_sub_dept/", {
        to_add: "SUBJECT",
        name,
      });
      setSubjectName("");
      setSuccessMessage(data.message || "Subject added successfully.");
    } catch (error) {
      const responseMessage =
        error.response?.data?.detail || error.response?.data?.message;
      setErrorMessage(
        typeof responseMessage === "string"
          ? responseMessage
          : error.message || "Unable to add subject.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h3> Add Subject</h3>
      <div>
        <div className="mb-3">
          <TextField
            id="outlined-basic"
            label="Subject"
            variant="outlined"
            value={subjectName}
            onChange={(event) => setSubjectName(event.target.value)}
            required
          />
        </div>
      </div>
      <div className="d-flex justify-content-center">
        <Button
          variant="contained"
          onClick={handleAddSubject}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Adding..." : "Add Subject"}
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
