import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/page'
import { Loader2 } from 'lucide-react'

import StudentLayout from './pages/student/layout'
import AdminLayout from './pages/admin/layout'
import TeacherLayout from './pages/teacher/layout'
import FinanceLayout from './pages/finance/layout'
import RegistrationLayout from './pages/registration/layout'
import RegistrialLayout from './pages/registrial/layout'

import StudentProtectedRoute from './components/student/StudentProtectedRoute';

const StudentDashboard = React.lazy(() => import('./pages/student/dashboard/page'))
const StudentProfile = React.lazy(() => import('./pages/student/profile/page'))
const StudentAcademic = React.lazy(() => import('./pages/student/academic/page'))
const StudentCurriculum = React.lazy(() => import('./pages/student/curriculum/page'))
const StudentCheckPayment = React.lazy(() => import('./pages/student/check_payment/page'))
const StudentCourseAudit = React.lazy(() => import('./pages/student/course_audit/page'))
const StudentSettings = React.lazy(() => import('./pages/student/settings/page'))

import TeacherProtectedRoute from './components/teacher/TeacherProtectedRoute';

const TeacherDashboard = React.lazy(() => import('./pages/teacher/dashboard/page'))
const TeacherCourses = React.lazy(() => import('./pages/teacher/courses/page'))
const TeacherAttendance = React.lazy(() => import('./pages/teacher/attendance/page'))
const TeacherManageGrades = React.lazy(() => import('./pages/teacher/manage-grades/page'))
const TeacherProfile = React.lazy(() => import('./pages/teacher/profile/page'))
const TeacherSettings = React.lazy(() => import('./pages/teacher/settings/page'))

import AdminProtectedRoute from './components/admin/AdminProtectedRoute';

const AdminDashboard = React.lazy(() => import('./pages/admin/dashboard/page'))
const AdminAnnouncements = React.lazy(() => import('./pages/admin/announcements/page'))
const AdminCourses = React.lazy(() => import('./pages/admin/courses/page'))
const AdminProfile = React.lazy(() => import('./pages/admin/profile/page'))
const AdminReports = React.lazy(() => import('./pages/admin/reports/page'))
const AdminSettings = React.lazy(() => import('./pages/admin/settings/page'))
const AdminStaff = React.lazy(() => import('./pages/admin/staff/page'))
const AdminStudents = React.lazy(() => import('./pages/admin/students/page'))


import FinanceProtectedRoute from './components/finance/FinanceProtectedRoute';

const FinanceDashboard = React.lazy(() => import('./pages/finance/dashboard/page'))
const FinanceHistory = React.lazy(() => import('./pages/finance/dashboard/history/page'))
const FinanceMonthlyFees = React.lazy(() => import('./pages/finance/dashboard/monthly-fees/page'))
const FinanceNotifications = React.lazy(() => import('./pages/finance/dashboard/notifications/page'))
const FinanceProfile = React.lazy(() => import('./pages/finance/dashboard/profile/page'))
const FinanceRecordPayment = React.lazy(() => import('./pages/finance/dashboard/record-payment/page'))
const FinanceRegistrationFees = React.lazy(() => import('./pages/finance/dashboard/registration-fees/page'))
const FinanceReports = React.lazy(() => import('./pages/finance/dashboard/reports/page'))
const FinanceSettings = React.lazy(() => import('./pages/finance/dashboard/settings/page'))
const FinanceSettingsFees = React.lazy(() => import('./pages/finance/dashboard/settings/fees/page'))
const FinanceStudents = React.lazy(() => import('./pages/finance/dashboard/students/page'))
const FinanceTracking = React.lazy(() => import('./pages/finance/dashboard/tracking/page'))



const Registration = React.lazy(() => import('./pages/registration/page'))
const Registrial = React.lazy(() => import('./pages/registrial/page'))

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin"/></div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/student" element={<StudentProtectedRoute />}>
            <Route element={<StudentLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="profile" element={<StudentProfile />} />
              <Route path="academic" element={<StudentAcademic />} />
              <Route path="curriculum" element={<StudentCurriculum />} />
              <Route path="check_payment" element={<StudentCheckPayment />} />
              <Route path="course_audit" element={<StudentCourseAudit />} />
              <Route path="settings" element={<StudentSettings />} />
            </Route>
          </Route>

          <Route path="/teacher" element={<TeacherProtectedRoute />}>
            <Route element={<TeacherLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<TeacherDashboard />} />
              <Route path="courses" element={<TeacherCourses />} />
              <Route path="attendance" element={<TeacherAttendance />} />
              <Route path="manage-grades" element={<TeacherManageGrades />} />
              <Route path="profile" element={<TeacherProfile />} />
              <Route path="settings" element={<TeacherSettings />} />
            </Route>
          </Route>

          <Route path="/admin" element={<AdminProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="announcements" element={<AdminAnnouncements />} />
              <Route path="courses" element={<AdminCourses />} />
              <Route path="profile" element={<AdminProfile />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="staff" element={<AdminStaff />} />
              <Route path="students" element={<AdminStudents />} />
            </Route>
          </Route>

          <Route path="/finance" element={<FinanceProtectedRoute />}>
            <Route element={<FinanceLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<FinanceDashboard />} />
              <Route path="dashboard/history" element={<FinanceHistory />} />
              <Route path="dashboard/monthly-fees" element={<FinanceMonthlyFees />} />
              <Route path="dashboard/notifications" element={<FinanceNotifications />} />
              <Route path="dashboard/profile" element={<FinanceProfile />} />
              <Route path="dashboard/record-payment" element={<FinanceRecordPayment />} />
              <Route path="dashboard/registration-fees" element={<FinanceRegistrationFees />} />
              <Route path="dashboard/reports" element={<FinanceReports />} />
              <Route path="dashboard/settings" element={<FinanceSettings />} />
              <Route path="dashboard/settings/fees" element={<FinanceSettingsFees />} />
              <Route path="dashboard/students" element={<FinanceStudents />} />
              <Route path="dashboard/tracking" element={<FinanceTracking />} />
            </Route>
          </Route>

          <Route path="/registration" element={<RegistrationLayout />}>
            <Route index element={<Registration />} />
          </Route>

          <Route path="/registrial" element={<RegistrialLayout />}>
            <Route index element={<Registrial />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
