"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import { TeacherStats } from "@/components/teacher/teacher-stats"
import { TeacherCourseList } from "@/components/teacher/teacher-course-list"
import { UpcomingClasses } from "@/components/teacher/upcoming-classes"
import { RecentActivity } from "@/components/teacher/recent-activity"
import { mockTeacherProfile, mockTeacherCourses } from "@/lib/mock-data"
import { Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, ClipboardList, Settings } from "lucide-react"

export default function TeacherDashboard() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    console.log("[v0] Teacher dashboard - checking authentication")
    const checkAuth = () => {
      const user = getCurrentUser()
      console.log("[v0] Current user:", user)

      if (!user || user.role !== "teacher") {
        console.log("[v0] No valid teacher user found, redirecting to login")
        router.push("/")
      } else {
        console.log("[v0] Teacher authenticated successfully")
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

  const totalStudents = mockTeacherCourses.reduce((sum, course) => sum + course.enrolledStudents, 0)

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance mb-2">
            Welcome, {mockTeacherProfile.title} {mockTeacherProfile.name.split(" ")[1]}!
          </h1>
          <p className="text-muted-foreground">Manage your courses and student records</p>
        </div>

        <TeacherStats courses={mockTeacherCourses.length} totalStudents={totalStudents} />

        <div className="grid gap-6 lg:grid-cols-3 mt-6">
          <div className="lg:col-span-2 space-y-6">
            <TeacherCourseList courses={mockTeacherCourses} />
            {/* <UpcomingClasses courses={mockTeacherCourses} /> */}
          </div>

          {/* Right column: Quick Actions (beside My Courses) and Recent Activity */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common teacher tasks</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-3">
                  <Button variant="outline" className="justify-start gap-3" onClick={() => router.push('/teacher/manage-grades')}>
                    <FileText className="h-4 w-4" />
                    <span>Submit Grades</span>
                  </Button>

                  <Button variant="outline" className="justify-start gap-3" onClick={() => router.push('/teacher/attendance')}>
                    <ClipboardList className="h-4 w-4" />
                    <span>Take Attendance</span>
                  </Button>

                  <Button variant="outline" className="justify-start gap-3" onClick={() => router.push('/teacher/settings')}>
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent activity placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Recent class and student interactions</CardDescription>
              </CardHeader>
              <CardContent>
                {/* If RecentActivity component is available, render it; otherwise keep placeholder */}
                <RecentActivity />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
