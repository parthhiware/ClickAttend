import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import client from "../../../utils/client";

export default function AddDepartment() {
  const [departmentName, setDepartmentName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleAddDepartment = async () => {
    const name = departmentName.trim();
    if (!name) {
      setErrorMessage("Please enter a department name.");
      return;
    }

    setIsSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const { data } = await client.post("dashboard/management/add_sub_dept/", {
        to_add: "DEPARTMENT",
        name,
      });
      setDepartmentName("");
      setSuccessMessage(data.message || "Department added successfully.");
    } catch (error) {
      const responseMessage =
        error.response?.data?.detail || error.response?.data?.message;
      setErrorMessage(
        typeof responseMessage === "string"
          ? responseMessage
          : error.message || "Unable to add department.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h3> Add Department</h3>
      <div>
        <div className="mb-3">
          <TextField
            id="outlined-basic"
            label="Department"
            variant="outlined"
            value={departmentName}
            onChange={(event) => setDepartmentName(event.target.value)}
            required
          />
        </div>
      </div>
      <div className="d-flex justify-content-center">
        <Button
          variant="contained"
          onClick={handleAddDepartment}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Adding..." : "Add Department"}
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
