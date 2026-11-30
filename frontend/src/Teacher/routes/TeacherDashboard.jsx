import React, { useEffect, useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  Outlet,
  useNavigate,
  useLocation,
  useOutletContext,
} from "react-router-dom";
import TeacherNavBar from "../Dashbord/TeacherNavBar";
import TeacherSideBar from "../Dashbord/TeacherSideBar";
import TeahcerSheet from "../Dashbord/TeahcerSheet";
import More from "../Dashbord/More";
import Edit from "../Dashbord/Edit";
import client from "../../utils/client";
import "./TeacherDashboard.css";

function TeacherLayout() {
  const [teacherData, setTeacherData] = useState({
    department: "",
    subjects: [],
  });
  const [isLoadingTeacherData, setIsLoadingTeacherData] = useState(true);
  const [teacherDataError, setTeacherDataError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadTeacherData = async () => {
      try {
        const { data } = await client.get("dashboard/teacher/teacher_subjects");
        const [department, subjects] =
          data && typeof data === "object" && !Array.isArray(data)
            ? Object.entries(data)[0] || []
            : [];

        if (
          typeof department !== "string" ||
          !Array.isArray(subjects) ||
          subjects.some((subject) => typeof subject !== "string")
        ) {
          throw new Error("Invalid teacher department and subject data received.");
        }

        if (isMounted) {
          setTeacherData({ department, subjects });
          setTeacherDataError("");
        }
      } catch (error) {
        if (isMounted) {
          const responseMessage =
            error.response?.data?.detail || error.response?.data?.error;
          setTeacherDataError(
            typeof responseMessage === "string"
              ? responseMessage
              : error.message || "Unable to load teacher departments and subjects.",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoadingTeacherData(false);
        }
      }
    };

    loadTeacherData();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="teacher-dashboard-layout vh-100 w-100 overflow-hidden bg-white">
      <TeacherSideBar />
      <TeacherNavBar />
      <main className="teacher-dashboard-content">
        <Outlet
          context={{
            ...teacherData,
            isLoadingTeacherData,
            teacherDataError,
          }}
        />
      </main>
    </div>
  );
}

function TeacherSheetRoute() {
  const navigate = useNavigate();
  const { department, subjects, isLoadingTeacherData, teacherDataError } =
    useOutletContext();

  return (
    <TeahcerSheet
      department={department}
      subjects={subjects}
      isLoadingTeacherData={isLoadingTeacherData}
      teacherDataError={teacherDataError}
      onMoreClick={(row, attendanceContext) =>
        navigate("/teacher/sheet/more", {
          state: {
            student: row,
            department: attendanceContext?.department,
            subject: attendanceContext?.subject,
          },
        })
      }
    />
  );
}

function TeacherMorePage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  return (
    <More
      student={state?.student}
      department={state?.department}
      subject={state?.subject}
      onClose={() => navigate("/teacher/sheet")}
    />
  );
}

export default function TeacherDashboard() {
  return (
    <Routes>
      <Route element={<TeacherLayout />}>
        <Route index element={<Navigate to="sheet" replace />} />
        <Route path="sheet" element={<TeacherSheetRoute />} />
        <Route path="sheet/more" element={<TeacherMorePage />} />
        <Route path="sheet/edit" element={<Edit />} />
      </Route>
    </Routes>
  );
}