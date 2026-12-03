import React, { useState } from "react";
import { useOutlet } from "react-router-dom";
import Search from "./Search";
import Print from "./Print";
import VerticalScrollDemo from "./Table";
import More from "./More";

export default function TeahcerSheet({
  department,
  subjects,
  isLoadingTeacherData,
  teacherDataError,
}) {
  const outlet = useOutlet();
  const [students, setStudents] = useState(null);
  const [attendanceContext, setAttendanceContext] = useState(null);
  const [reportContext, setReportContext] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showPrint, setShowPrint] = useState(false);

  const handleSearchResults = (results, context) => {
    setStudents(
      results.map((student) => ({
        ...student,
        id: student.student_id ?? student.id,
        prn: student.roll_no ?? student.prn ?? "",
        studentName: student.name ?? student.studentName ?? "",
        present:
          typeof student.attendance === "string" &&
          student.attendance.trim().toUpperCase() === "P",
      })),
    );
    setAttendanceContext(context);
  };

  const handleStudentUpdate = (updatedStudent) => {
    setStudents((currentStudents) =>
      currentStudents?.map((student) =>
        student.id === updatedStudent.id
          ? { ...student, ...updatedStudent }
          : student,
      ) ?? null,
    );
    setSelectedStudent(updatedStudent);
  };

  return (
    <div className="teacher-sheet d-flex flex-column gap-3">
      <Search
        department={department}
        subjects={subjects}
        isLoadingTeacherData={isLoadingTeacherData}
        teacherDataError={teacherDataError}
        onSearchClick={handleSearchResults}
        onPrintClick={(context) => {
          setReportContext(context);
          setSelectedStudent(null);
          setShowPrint(true);
        }}
      />
      {outlet || (
        <>
          <div style={{ display: selectedStudent ? "none" : "block" }}>
            {showPrint ? (
              <Print
                reportContext={reportContext}
                onBack={() => setShowPrint(false)}
              />
            ) : (
              <VerticalScrollDemo
                onMoreClick={setSelectedStudent}
                rows={students}
                attendanceContext={attendanceContext}
              />
            )}
          </div>
          {selectedStudent && (
            <More
              student={selectedStudent}
              department={attendanceContext?.department}
              subject={attendanceContext?.subject}
              onClose={() => setSelectedStudent(null)}
              onStudentUpdate={handleStudentUpdate}
            />
          )}
        </>
      )}
    </div>
  );
}
