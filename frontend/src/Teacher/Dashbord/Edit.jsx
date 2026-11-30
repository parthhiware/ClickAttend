import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const EMPTY_STUDENT = {};

export default function Edit({
  student: studentProp,
  onCancel,
  onUpdate,
}) {
  const { state } = useLocation();
  const navigate = useNavigate();
  const student = studentProp || state?.student || EMPTY_STUDENT;

  const [studentName, setStudentName] = useState(student?.studentName || "");
  const [prn, setPrn] = useState(student?.prn || "");

  useEffect(() => {
    setStudentName(student?.studentName || "");
    setPrn(student?.prn || "");
  }, [student?.studentName, student?.prn]);

  const handleUpdate = () => {
    const updatedStudent = {
      ...student,
      studentName,
      prn,
    };

    if (onUpdate) {
      onUpdate(updatedStudent);
    } else {
      navigate("/teacher");
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate(-1);
    }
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
        <Button variant="outlined" onClick={handleCancel}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleUpdate}>
          Update Student
        </Button>
      </div>
    </div>
  );
}