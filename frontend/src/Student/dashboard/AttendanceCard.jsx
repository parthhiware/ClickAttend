// AttendanceCard.jsx
import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import "./AttendanceCard.css";

export default function AttendanceCard({
  subject = "Subject",
  percentage = "0.00",
  totalClasses = 0,
  attendedClasses = 0,
}) {
  return (
    <Card className="attendance-card">
      <CardContent className="attendance-card-content">
        <Typography className="attendance-card-subject">
          {subject}
        </Typography>
        <Typography className="attendance-card-subject">
          <p>Total classes : {totalClasses}</p>
          <p>You attended : {attendedClasses}</p>
          <p>Your attendance is :</p>
        </Typography>
        <Typography variant="h5" component="div" className="attendance-card-value">
          {percentage}%
        </Typography>
      </CardContent>
    </Card>
  );
}