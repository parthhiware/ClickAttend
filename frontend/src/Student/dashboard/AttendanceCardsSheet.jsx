import React, { useEffect, useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import AttendanceCard from "./AttendanceCard";
import "./AttendanceCardsSheet.css";
import client from "../../utils/client";

export default function AttendanceCardsSheet() {
  const [student, setStudent] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadAttendance = async () => {
      try {
        const { data } = await client.get("dashboard/student/");
        if (
          !data ||
          typeof data !== "object" ||
          !data.attendance ||
          typeof data.attendance !== "object" ||
          Array.isArray(data.attendance)
        ) {
          throw new Error("Invalid student attendance data received.");
        }

        if (isMounted) {
          setStudent({ name: data.name, prn: data.prn });
          setSubjects(
            Object.entries(data.attendance).map(([subject, records]) => {
              const attendance = Array.isArray(records) ? records : [];
              const totalClasses = attendance.length;
              const attendedClasses = attendance.filter(
                (status) => status === "P",
              ).length;
              const percentage = totalClasses
                ? (attendedClasses / totalClasses) * 100
                : 0;

              return {
                subject,
                totalClasses,
                attendedClasses,
                percentage: percentage.toFixed(2),
              };
            }),
          );
          setError("");
        }
      } catch (requestError) {
        if (isMounted) {
          const responseMessage =
            requestError.response?.data?.detail ||
            requestError.response?.data?.error;
          setError(
            typeof responseMessage === "string"
              ? responseMessage
              : requestError.message || "Unable to load attendance.",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadAttendance();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="student-report">
      <div className="student-report-inner">
        <Card className="student-info-card">
          <CardContent className="student-info-content">
            <Typography variant="subtitle1" className="fw-bold mb-1">
              Student Name: {student?.name ?? ""}
            </Typography>
            <Typography variant="body2" className="text-secondary mb-1">
              PRN: {student?.prn ?? ""}
            </Typography>
          </CardContent>
        </Card>

        {error && <Alert severity="error">{error}</Alert>}
        {isLoading && <Typography>Loading attendance...</Typography>}
        <div className="attendance-cards-grid">
          {subjects.map((subject) => (
            <AttendanceCard key={subject.subject} {...subject} />
          ))}
          {!isLoading && !error && subjects.length === 0 && (
            <Typography>No attendance records available.</Typography>
          )}
        </div>
      </div>
    </section>
  );
}