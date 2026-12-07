import { useEffect, useState } from "react";
import { Alert, Box, Button, IconButton, Typography } from "@mui/material";
import client from "../../utils/client";
import Edit from "./Edit";

const detailBoxSx = {
  width: "100%",
  maxWidth: 360,
  mx: "auto",
  border: "1px solid #dee2e6",
  borderRadius: "14px",
  px: 3,
  py: 1.5,
  textAlign: "center",
};

function StudentDetailsNav({ onClose }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        p: 2,
        borderBottom: "1.5px solid #212529",
      }}
    >
      <Typography fontWeight={600}>Student details</Typography>
      <IconButton
        aria-label="Close student details"
        onClick={onClose}
        sx={{ position: "absolute", right: 12, color: "#212529" }}
      >
        ✕
      </IconButton>
    </Box>
  );
}

function UpdateButton({ onClick }) {
  return (
    <Button variant="outlined" onClick={onClick}>
      Update
    </Button>
  );
}

function StudentSummary({ student, attendancePercentage }) {
  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 4,
      }}
    >
      <Box sx={detailBoxSx}>
        <Typography>PRN: {student.prn ?? ""}</Typography>
      </Box>
      <Box sx={detailBoxSx}>
        <Typography>Name: {student.studentName ?? student.name ?? ""}</Typography>
      </Box>
      <Box sx={detailBoxSx}>
        <Typography>
          Attendance%:{" "}
          {attendancePercentage === null
            ? "--"
            : `${attendancePercentage.toFixed(2)}%`}
        </Typography>
      </Box>
    </Box>
  );
}

export default function More({
  student,
  department,
  subject,
  onClose,
  onStudentUpdate,
}) {
  const studentId = student?.id;
  const [studentDetails, setStudentDetails] = useState(student || {});
  const [attendancePercentage, setAttendancePercentage] = useState(null);
  const [isLoadingAttendance, setIsLoadingAttendance] = useState(false);
  const [attendanceError, setAttendanceError] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setStudentDetails(student || {});
  }, [student]);

  useEffect(() => {
    let isCurrent = true;

    const loadAttendance = async () => {
      if (!studentId || !department || !subject) {
        setAttendancePercentage(null);
        setIsLoadingAttendance(false);
        setAttendanceError("Student, department, and subject are required.");
        return;
      }

      setIsLoadingAttendance(true);
      setAttendancePercentage(null);
      setAttendanceError("");

      try {
        const { data } = await client.get("dashboard/teacher/student_details", {
          params: {
            student_id: studentId,
            department,
            subject,
          },
        });

        if (!Array.isArray(data)) {
          throw new Error("Invalid attendance data received from the server.");
        }

        const presentCount = data.filter((status) => status === "P").length;
        const percentage = data.length ? (presentCount / data.length) * 100 : 0;
        if (isCurrent) {
          setAttendancePercentage(percentage);
        }
      } catch (error) {
        if (isCurrent) {
          const responseMessage =
            error.response?.data?.detail || error.response?.data?.error;
          setAttendanceError(
            typeof responseMessage === "string"
              ? responseMessage
              : error.message || "Unable to load attendance.",
          );
        }
      } finally {
        if (isCurrent) {
          setIsLoadingAttendance(false);
        }
      }
    };

    loadAttendance();
    return () => {
      isCurrent = false;
    };
  }, [studentId, department, subject]);

  return (
    <Box
      sx={{
        minHeight: "30vh",
        width: "100%",
        bgcolor: "#fff",
        border: "2px solid #0000002f",
        borderRadius: "12px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <StudentDetailsNav onClose={onClose} />

      <Box sx={{ display: "flex", flex: 1 }}>
        <Box
          sx={{
            flex: 1,
            p: 4,
            borderRight: isEditing ? "none" : "1.5px solid #21252923",
          }}
        >
          {!isEditing && attendanceError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {attendanceError}
            </Alert>
          )}
          {!isEditing && isLoadingAttendance && (
            <Typography sx={{ mb: 2 }}>Loading attendance...</Typography>
          )}
          {isEditing ? (
            <Edit
              student={studentDetails}
              onCancel={() => setIsEditing(false)}
              onUpdate={(updatedStudent) => {
                setStudentDetails(updatedStudent);
                setIsEditing(false);
                onStudentUpdate?.(updatedStudent);
              }}
            />
          ) : (
            <StudentSummary
              student={studentDetails}
              attendancePercentage={attendancePercentage}
            />
          )}
        </Box>

        {/* {!isEditing && (
          <Box
            sx={{
              width: 160,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <UpdateButton onClick={() => setIsEditing(true)} />
          </Box>
        )} */}
      </Box>
    </Box>
  );
}
