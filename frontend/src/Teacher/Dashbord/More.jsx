import { useEffect, useState } from "react";
import { Box, Button, IconButton, Typography } from "@mui/material";
import Edit from "./Edit";

const DEFAULT_STUDENT = {
  prn: "PRN001",
  studentName: "Uday Hiwarkar",
  attendance: 78,
};

const detailBoxSx = {
  border: "1.5px solid #212529",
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

function StudentSummary({ student }) {
  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 2.5,
      }}
    >
      <Box sx={detailBoxSx}>
        <Typography>PRN: {student.prn}</Typography>
      </Box>
      <Box sx={detailBoxSx}>
        <Typography>Name: {student.studentName}</Typography>
      </Box>
      <Box sx={detailBoxSx}>
        <Typography>Attendance%: {student.attendance ?? 0}%</Typography>
      </Box>
    </Box>
  );
}

export default function More({ student = DEFAULT_STUDENT, onClose, onUpdate }) {
  const [studentDetails, setStudentDetails] = useState(student || DEFAULT_STUDENT);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setStudentDetails(student || DEFAULT_STUDENT);
    setIsEditing(false);
  }, [student]);

  const handleUpdate = (updatedStudent) => {
    setStudentDetails(updatedStudent);
    setIsEditing(false);
    onUpdate?.(updatedStudent);
  };

  return (
    <Box
      sx={{
        minHeight: "60vh",
        width: "100%",
        bgcolor: "#fff",
        border: "1.5px solid #212529",
        borderRadius: "16px",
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
            borderRight: "1.5px solid #212529",
          }}
        >
          {isEditing ? (
            <Edit
              student={studentDetails}
              onCancel={() => setIsEditing(false)}
              onUpdate={handleUpdate}
            />
          ) : (
            <StudentSummary student={studentDetails} />
          )}
        </Box>

        {!isEditing && (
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
        )}
      </Box>
    </Box>
  );
}
