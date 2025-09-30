"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { getCurrentUser, logout } from "@/lib/auth"
import { TeacherHeader } from "@/components/teacher/teacher-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockTeacherProfile, mockTeacherCourses, mockCourseStudents } from "@/lib/mock-data"
import { ArrowLeft, Users, FileEdit, ClipboardCheck, Clock, MapPin } from "lucide-react"

export default function CourseDetailPage() {
  const router = useRouter()
  const params = useParams()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const user = getCurrentUser()
    if (!user || user.role !== "teacher") {
      router.push("/")
    }
  }, [router])

  if (!mounted) {
    return null
  }

  const courseId = params.id as string
  const course = mockTeacherCourses.find((c) => c.id === courseId)
  const students = mockCourseStudents[courseId] || []

  if (!course) {
    return <div>Course not found</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <TeacherHeader
        profile={mockTeacherProfile}
        onLogout={() => {
          logout()
          router.push("/")
        }}
      />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <Button asChild variant="ghost" className="mb-4">
          <Link href="/teacher/courses">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Courses
          </Link>
        </Button>

        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-balance">{course.name}</h1>
            <Badge variant="default">Active</Badge>
          </div>
          <p className="text-muted-foreground">{course.code}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Enrolled Students</p>
                  <p className="text-2xl font-bold">
                    {course.enrolledStudents}/{course.maxCapacity}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="bg-blue-500/10 text-blue-600 dark:text-blue-400 p-3 rounded-full">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Schedule</p>
                  <p className="text-sm font-medium">{course.schedule}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="bg-green-500/10 text-green-600 dark:text-green-400 p-3 rounded-full">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Room</p>
                  <p className="text-sm font-medium">{course.room}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Link href={`/teacher/courses/${courseId}/roster`} className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg">
                    <Users className="h-6 w-6" />
                  </div>
                </div>
                <CardTitle>Student Roster</CardTitle>
                <CardDescription>View and manage enrolled students</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{students.length} students enrolled</p>
              </CardContent>
            </Card>
          </Link>

          <Link href={`/teacher/courses/${courseId}/grades`} className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-blue-500/10 text-blue-600 dark:text-blue-400 p-3 rounded-lg">
                    <FileEdit className="h-6 w-6" />
                  </div>
                </div>
                <CardTitle>Grade Entry</CardTitle>
                <CardDescription>Enter and update student grades</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Manage midterm, final, and overall grades</p>
              </CardContent>
            </Card>
          </Link>

          <Link href={`/teacher/courses/${courseId}/attendance`} className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-green-500/10 text-green-600 dark:text-green-400 p-3 rounded-lg">
                    <ClipboardCheck className="h-6 w-6" />
                  </div>
                </div>
                <CardTitle>Attendance</CardTitle>
                <CardDescription>Record and track student attendance</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Take attendance for each class session</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  )
}
