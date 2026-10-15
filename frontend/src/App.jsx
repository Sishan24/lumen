import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { NotificationProvider } from './context/NotificationContext'
import LoadingSpinner from './components/common/LoadingSpinner'
import DashboardLayout from './components/layout/DashboardLayout'

// ─── Public Pages ────────────────────────────────────────────────────────────
import LandingPage from './pages/public/LandingPage'
import LoginPage from './pages/public/LoginPage'
import RegisterPage from './pages/public/RegisterPage'
import ForgotPasswordPage from './pages/public/ForgotPasswordPage'
import ResetPasswordPage from './pages/public/ResetPasswordPage'
import NotFoundPage from './pages/public/NotFoundPage'

// ─── Student Pages ───────────────────────────────────────────────────────────
import StudentDashboard from './pages/student/Dashboard'
import StudentProfile from './pages/student/Profile'
import StudentSubjects from './pages/student/Subjects'
import StudentAttendance from './pages/student/Attendance'
import StudentMarks from './pages/student/Marks'
import StudentAssessments from './pages/student/Assessments'
import StudentPerformance from './pages/student/Performance'
import StudentAcademicJourney from './pages/student/AcademicJourney'
import StudentNotifications from './pages/student/Notifications'

// ─── Teacher Pages ───────────────────────────────────────────────────────────
import TeacherDashboard from './pages/teacher/Dashboard'
import TeacherStudents from './pages/teacher/Students'
import TeacherSubjects from './pages/teacher/Subjects'
import TeacherAssessments from './pages/teacher/Assessments'
import TeacherMarks from './pages/teacher/Marks'
import TeacherAttendance from './pages/teacher/Attendance'
import TeacherPerformance from './pages/teacher/Performance'

// ─── Admin Pages ─────────────────────────────────────────────────────────────
import AdminDashboard from './pages/admin/Dashboard'
import AdminUsers from './pages/admin/Users'
import AdminStudents from './pages/admin/Students'
import AdminTeachers from './pages/admin/Teachers'
import AdminClasses from './pages/admin/Classes'
import AdminSubjects from './pages/admin/Subjects'
import AdminSettings from './pages/admin/Settings'

// ─── Route Guards ────────────────────────────────────────────────────────────
function RequireAuth({ children, allowedRoles }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingSpinner />
  if (!user) return <Navigate to="/login" replace />
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to the user's home
    if (user.role === 'STUDENT') return <Navigate to="/student/dashboard" replace />
    if (user.role === 'TEACHER') return <Navigate to="/teacher/dashboard" replace />
    if (user.role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />
    return <Navigate to="/login" replace />
  }
  return children
}

function RoleHome() {
  const { user, loading } = useAuth()
  if (loading) return <LoadingSpinner />
  if (!user) return <Navigate to="/" replace />
  if (user.role === 'STUDENT') return <Navigate to="/student/dashboard" replace />
  if (user.role === 'TEACHER') return <Navigate to="/teacher/dashboard" replace />
  if (user.role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />
  return <Navigate to="/login" replace />
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              {/* Public */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />

              {/* Role-based home redirect */}
              <Route path="/home" element={<RoleHome />} />

              {/* ── Student ───────────────────────────────────────────── */}
              <Route path="/student" element={<DashboardLayout allowedRoles={['STUDENT']} />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="profile" element={<StudentProfile />} />
                <Route path="subjects" element={<StudentSubjects />} />
                <Route path="attendance" element={<StudentAttendance />} />
                <Route path="marks" element={<StudentMarks />} />
                <Route path="assessments" element={<StudentAssessments />} />
                <Route path="performance" element={<StudentPerformance />} />
                <Route path="academic-journey" element={<StudentAcademicJourney />} />
                <Route path="notifications" element={<StudentNotifications />} />
              </Route>

              {/* ── Teacher ───────────────────────────────────────────── */}
              <Route path="/teacher" element={<DashboardLayout allowedRoles={['TEACHER', 'ADMIN']} />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<TeacherDashboard />} />
                <Route path="students" element={<TeacherStudents />} />
                <Route path="subjects" element={<TeacherSubjects />} />
                <Route path="assessments" element={<TeacherAssessments />} />
                <Route path="marks" element={<TeacherMarks />} />
                <Route path="attendance" element={<TeacherAttendance />} />
                <Route path="performance" element={<TeacherPerformance />} />
              </Route>

              {/* ── Admin ─────────────────────────────────────────────── */}
              <Route path="/admin" element={<DashboardLayout allowedRoles={['ADMIN']} />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="students" element={<AdminStudents />} />
                <Route path="teachers" element={<AdminTeachers />} />
                <Route path="classes" element={<AdminClasses />} />
                <Route path="subjects" element={<AdminSubjects />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>

              {/* 404 */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
