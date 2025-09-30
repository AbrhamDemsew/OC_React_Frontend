"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import { AdminHeader } from "@/components/admin/admin-header"
import { AdminStats } from "@/components/admin/admin-stats"
import { RecentEnrollments } from "@/components/admin/recent-enrollments"
import { CourseManagement } from "@/components/admin/course-management"
import { StaffManagement } from "@/components/admin/staff-management"
import { QuickAdminActions } from "@/components/admin/quick-admin-actions"
import { mockAdminProfile, mockEnrollmentStats, mockAllCourses, mockAllStaff } from "@/lib/mock-data"
import { Loader2 } from "lucide-react"

export default function AdminDashboard() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    console.log("[v0] Admin dashboard - checking authentication")
    const checkAuth = () => {
      const user = getCurrentUser()
      console.log("[v0] Current user:", user)

      if (!user || user.role !== "admin") {
        console.log("[v0] No valid admin user found, redirecting to login")
        router.push("/")
      } else {
        console.log("[v0] Admin authenticated successfully")
        setIsAuthenticated(true)
      }
      setIsLoading(false)
    }

    // Small delay to ensure localStorage is ready
    const timer = setTimeout(checkAuth, 50)
    return () => clearTimeout(timer)
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader
        profile={mockAdminProfile}
        onLogout={() => {
          logout()
          router.push("/")
        }}
      />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage students, courses, and academic staff</p>
        </div>

        <AdminStats stats={mockEnrollmentStats} totalCourses={mockAllCourses.length} totalStaff={mockAllStaff.length} />

        <div className="grid gap-6 lg:grid-cols-3 mt-6">
          <div className="lg:col-span-2 space-y-6">
            <CourseManagement courses={mockAllCourses} />
            <StaffManagement staff={mockAllStaff} />
          </div>
          <div className="space-y-6">
            <QuickAdminActions />
            <RecentEnrollments />
          </div>
        </div>
      </main>
    </div>
  )
}
