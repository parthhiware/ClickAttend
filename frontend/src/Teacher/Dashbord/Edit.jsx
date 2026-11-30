import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Alert from "@mui/material/Alert";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import client from "../../utils/client";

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
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    setStudentName(student?.studentName || "");
    setPrn(student?.prn || "");
  }, [student?.studentName, student?.prn]);

  const handleUpdate = async () => {
    if (!student?.id) {
      setSaveError("Student ID is unavailable.");
      return;
    }

    setIsSaving(true);
    setSaveError("");

    try {
      const { data } = await client.patch(
        `dashboard/teacher/${student.id}/edit_student`,
        {
          name: studentName,
          roll_no: prn,
        },
      );

      const updatedName = data.data?.name ?? studentName;
      const updatedPrn = data.data?.roll_no ?? prn;
      const updatedStudent = {
        ...student,
        name: updatedName,
        studentName: updatedName,
        roll_no: updatedPrn,
        prn: updatedPrn,
      };

      if (onUpdate) {
        onUpdate(updatedStudent);
      } else {
        navigate("/teacher/sheet/more", {
          state: {
            student: updatedStudent,
            department: state?.department,
            subject: state?.subject,
          },
        });
      }
    } catch (error) {
      const responseMessage =
        error.response?.data?.detail || error.response?.data?.error;
      setSaveError(
        typeof responseMessage === "string"
          ? responseMessage
          : error.message || "Unable to update student.",
      );
    } finally {
      setIsSaving(false);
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
      {saveError && (
        <Alert severity="error" className="mb-3">
          {saveError}
        </Alert>
      )}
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
        <Button
          variant="contained"
          onClick={handleUpdate}
          disabled={isSaving}
        >
          {isSaving ? "Updating..." : "Update Student"}
        </Button>
      </div>
    </div>
  );
}