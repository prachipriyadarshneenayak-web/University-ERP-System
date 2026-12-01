import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastProvider } from "./context/ToastContext";
import AuthProvider from "./context/AuthContext";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Students from "./pages/Students";
import Faculty from "./pages/Faculty";
import Schools from "./pages/Schools";
import Departments from "./pages/Departments";
import Programs from "./pages/Programs";
import Subjects from "./pages/Subjects";
import Course from "./pages/Course";
import Attendance from "./pages/Attendance";
import Timetable from "./pages/Timetable";
import Exams from "./pages/Exams";
import Results from "./pages/Results";
import Fees from "./pages/Fees";
import Notices from "./pages/Notices";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import AttendanceHistory from "./pages/AttendanceHistory";

import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>

            {/* Public Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            {/* Protected ERP Pages */}
            <Route element={<ProtectedRoute />}>
              
              <Route element={<MainLayout />}>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="students" element={<Students />} />
                <Route path="faculty" element={<Faculty />} />
                <Route path="schools" element={<Schools />} />
                <Route path="departments" element={<Departments />} />
                <Route path="programs" element={<Programs />} />
                <Route path="subjects" element={<Subjects />} />
                <Route path="course" element={<Course />} />

                <Route path="attendance" element={<Attendance />} />
                <Route path="attendance/year" element={<Attendance />} />
                <Route path="attendance/program" element={<Attendance />} />
                <Route path="attendance/course" element={<Attendance />} />
                <Route path="attendance/mark" element={<Attendance />} />
                <Route path="attendance-history" element={<AttendanceHistory />} />

                <Route path="timetable" element={<Timetable />} />
                <Route path="exams" element={<Exams />} />
                <Route path="results" element={<Results />} />
                <Route path="fees" element={<Fees />} />
                <Route path="notices" element={<Notices />} />
                <Route path="users" element={<Users />} />
                <Route path="settings" element={<Settings />} />
              </Route>

            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFound />} />

          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;