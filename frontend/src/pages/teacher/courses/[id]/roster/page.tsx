"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { getCurrentUser, logout } from "@/lib/auth"
import { TeacherHeader } from "@/components/teacher/teacher-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { mockTeacherProfile, mockTeacherCourses, mockCourseStudents } from "@/lib/mock-data"
import { ArrowLeft, Search, Mail } from "lucide-react"

export default function CourseRosterPage() {
  const router = useRouter()
  const params = useParams()
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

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

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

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
          <Link href={`/teacher/courses/${courseId}`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Course
          </Link>
        </Button>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-balance mb-2">Student Roster</h1>
          <p className="text-muted-foreground">
            {course.code} - {course.name}
          </p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Enrolled Students</CardTitle>
                <CardDescription>
                  {students.length} students enrolled (Capacity: {course.maxCapacity})
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-3">
              {filteredStudents.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={student.profileImage || "/placeholder.svg"} alt={student.name} />
                      <AvatarFallback>
                        {student.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{student.name}</h3>
                        <Badge variant="outline">{student.studentId}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          <span>{student.email}</span>
                        </div>
                        <span>•</span>
                        <span>{student.department}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {student.attendance && (
                      <Badge variant={student.attendance >= 80 ? "default" : "destructive"}>
                        {student.attendance}% Attendance
                      </Badge>
                    )}
                    {student.overallGrade && <Badge variant="secondary">Grade: {student.overallGrade}</Badge>}
                  </div>
                </div>
              ))}
            </div>

            {filteredStudents.length === 0 && (
              <div className="py-12 text-center text-muted-foreground">
                <p>No students found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
