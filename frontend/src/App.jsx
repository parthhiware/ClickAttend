import { BrowserRouter, Route, Routes } from "react-router-dom";
import StudentDashboard from "./Student/dashboard/StudentDashboard";
import TeacherDashboard from "./Teacher/routes/TeacherDashboard";
import ManagementDashboard from "./Management/routes/ManagementDashboard";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute, { GuestRoute } from "./context/ProtectedRoutes";
import PageNotFound from "./PageNotFound";
import AuthPage from "./auth/AuthPage";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<AuthPage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
            <Route path="/student" element={<StudentDashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["TEACHER"]} />}>
            <Route path="/teacher/*" element={<TeacherDashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["MANAGEMENT"]} />}>
            <Route path="/management/*" element={<ManagementDashboard />} />
          </Route>

          <Route element={<ProtectedRoute redirectToDashboard />}>
            <Route path="/" element={<></>} />
          </Route>

          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
