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

const StudentDashboard = React.lazy(() => import('./pages/student/dashboard/page'))
const StudentProfile = React.lazy(() => import('./pages/student/profile/page'))
const StudentAcademic = React.lazy(() => import('./pages/student/academic/page'))
const StudentCurriculum = React.lazy(() => import('./pages/student/curriculum/page'))
const StudentCheckPayment = React.lazy(() => import('./pages/student/check_payment/page'))

import TeacherProtectedRoute from './components/teacher/TeacherProtectedRoute';

const TeacherDashboard = React.lazy(() => import('./pages/teacher/dashboard/page'))
const TeacherCourses = React.lazy(() => import('./pages/teacher/courses/page'))
const TeacherAttendance = React.lazy(() => import('./pages/teacher/attendance/page'))
const TeacherManageGrades = React.lazy(() => import('./pages/teacher/manage-grades/page'))
const TeacherProfile = React.lazy(() => import('./pages/teacher/profile/page'))
const TeacherSettings = React.lazy(() => import('./pages/teacher/settings/page'))

const AdminDashboard = React.lazy(() => import('./pages/admin/dashboard/page'))

const FinanceDashboard = React.lazy(() => import('./pages/finance/dashboard/page'))


const Registration = React.lazy(() => import('./pages/registration/page'))
const Registrial = React.lazy(() => import('./pages/registrial/page'))

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin"/></div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="academic" element={<StudentAcademic />} />
            <Route path="curriculum" element={<StudentCurriculum />} />
            <Route path="check_payment" element={<StudentCheckPayment />} />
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

          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
          </Route>

          <Route path="/finance" element={<FinanceLayout />}>
            <Route path="dashboard" element={<FinanceDashboard />} />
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
