import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import StudentDashboard from "./Student/dashboard/StudentDashboard";
import TeacherDashboard from "./Teacher/routes/TeacherDashboard";
import ManagementDashboard from "./Management/routes/ManagementDashboard";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./context/ProtectedRoutes";
import PageNotFound from "./PageNotFound"
import AuthPage from "./auth/AuthPage";

function App() {
  return (
    <BrowserRouter>
      {/* <AuthProvider>
          <Route path="/login" element={<AuthPage />} />
        <Routes>
          <Route path="student" element={<StudentDashboard />} />
          <Route path="teacher" element={<TeacherDashboard />} />
          <Route path="management" element={<ManagementDashboard />} />

          <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
            <Route path="/student" element={<StudentDashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["TEACHER"]} />}>
            <Route path="/teacher" element={<TeacherDashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["MANAGEMENT"]} />}>
            <Route path="/management" element={<ManagementDashboard />} />
          </Route>

          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="*" element={<PageNotFound />} />
          
        </Routes>
      </AuthProvider> */}
      <Routes>
        {ManagementDashboard()}
        {TeacherDashboard()}
        <Route path="/student" element={<StudentDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
