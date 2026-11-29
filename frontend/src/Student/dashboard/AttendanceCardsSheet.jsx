// StudentRepo.jsx
import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import AttendanceCard from "./AttendanceCard";
import "./AttendanceCardsSheet.css";

export default function AttendanceCardsSheet() {
  return (
    <section className="student-report">
      <div className="student-report-inner">
        <Card className="student-info-card">
          <CardContent className="student-info-content">
            <Typography variant="subtitle1" className="fw-bold mb-1">
              Student Name:
            </Typography>
            <Typography variant="body2" className="text-secondary mb-1">
              PRN:
            </Typography>
            <Typography variant="body2" className="text-secondary">
              Email:
            </Typography>
          </CardContent>
        </Card>

        <div className="attendance-cards-grid">
          <AttendanceCard />
          <AttendanceCard />
          <AttendanceCard />
          <AttendanceCard />
          <AttendanceCard />
          <AttendanceCard />
        </div>
      </div>
    </section>
  );
}