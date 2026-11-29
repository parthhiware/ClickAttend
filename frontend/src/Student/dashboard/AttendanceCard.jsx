// AttendanceCard.jsx
import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import "./AttendanceCard.css";

export default function AttendanceCard({
  subject = "Subject",
  percentage = "85%",
  label = "Attendance Percentage",
}) {
  return (
    <Card className="attendance-card">
      <CardContent className="attendance-card-content">
        <Typography className="attendance-card-subject">
          {subject}
        </Typography>
        <Typography variant="h5" component="div" className="attendance-card-value">
          {percentage}
        </Typography>
        <Typography className="attendance-card-label">
          {label}
        </Typography>
      </CardContent>
    </Card>
  );
}