import * as React from "react";
import { Box, Typography, IconButton } from "@mui/material";

const DEFAULT_STUDENT = { prn: "PRN001", studentName: "Uday Hiwarkar", attendance: 78 };
const boxSx = { border: "1.5px solid #212529", borderRadius: "14px", px: 3, py: 1.5, textAlign: "center" };

export default function More({ student = DEFAULT_STUDENT, onClose, onUpdate }) {
  const s = student || DEFAULT_STUDENT;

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
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative", p: 2, borderBottom: "1.5px solid #212529" }}>
        <Typography fontWeight={600}>Student details</Typography>
        <IconButton onClick={onClose} sx={{ position: "absolute", right: 12, color: "#212529" }}>✕</IconButton>
      </Box>

      <Box sx={{ display: "flex", flex: 1 }}>
        <Box sx={{ flex: 1, p: 4, display: "flex", flexDirection: "column", justifyContent: "center", gap: 2.5, borderRight: "1.5px solid #212529" }}>
          <Box sx={boxSx}><Typography>Prn: {s.prn}</Typography></Box>
          <Box sx={boxSx}><Typography>Name: {s.studentName}</Typography></Box>
          <Box sx={boxSx}><Typography>Attendance%: {s.attendance ?? 0}%</Typography></Box>
        </Box>

        <Box sx={{ width: 160, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <IconButton onClick={() => onUpdate?.(s)} sx={{ border: "1.5px solid #212529", borderRadius: "10px", px: 1.5, mb: 0.5, color: "#212529" }}>✎</IconButton>
          <Typography variant="body2" fontWeight={500}>update</Typography>
        </Box>
      </Box>
    </Box>
  );
}