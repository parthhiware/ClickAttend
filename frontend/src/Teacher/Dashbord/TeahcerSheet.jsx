import React, { useState } from "react";
import { useOutlet } from "react-router-dom";
import Search from "./Search";
import VerticalScrollDemo from "./Table";

export default function TeahcerSheet({
  department,
  subjects,
  isLoadingTeacherData,
  teacherDataError,
  onMoreClick,
}) {
  const outlet = useOutlet();
  const [students, setStudents] = useState(null);
  const [attendanceContext, setAttendanceContext] = useState(null);

  const handleSearchResults = (results, context) => {
    setStudents(
      results.map((student) => ({
        ...student,
        id: student.student_id ?? student.id,
        prn: student.roll_no ?? student.prn ?? "",
        studentName: student.name ?? student.studentName ?? "",
        present: student.attendance === "P",
      })),
    );
    setAttendanceContext(context);
  };

  return (
    <div className="teacher-sheet d-flex flex-column gap-3">
      <Search
        department={department}
        subjects={subjects}
        isLoadingTeacherData={isLoadingTeacherData}
        teacherDataError={teacherDataError}
        onSearchClick={handleSearchResults}
      />
      {outlet || (
        <VerticalScrollDemo
          onMoreClick={(row) => onMoreClick?.(row, attendanceContext)}
          rows={students}
          attendanceContext={attendanceContext}
        />
      )}
    </div>
  );
}
