import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

export default function Edit() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const student = state?.student;

  const [studentName, setStudentName] = useState(student?.studentName || "");
  const [prn, setPrn] = useState(student?.prn || "");

  const handleUpdate = () => {
    // Handle save/API update here
    navigate("/teacher");
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5">
      <h2 className="mb-3">Update Student</h2>
      <div className="mb-3">
        <TextField
          id="edit-student-name"
          label="Student Name"
          variant="outlined"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <TextField
          id="edit-student-prn"
          label="PRN"
          variant="outlined"
          value={prn}
          onChange={(e) => setPrn(e.target.value)}
        />
      </div>

      <div className="d-flex justify-content-center gap-2">
        <Button variant="contained" onClick={handleUpdate}>
          Update Student
        </Button>
      </div>
    </div>
  );
}