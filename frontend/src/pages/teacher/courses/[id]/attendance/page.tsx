"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { getCurrentUser, logout } from "@/lib/auth"
import { TeacherHeader } from "@/components/teacher/teacher-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { mockTeacherProfile, mockTeacherCourses, mockCourseStudents } from "@/lib/mock-data"
import { ArrowLeft, Save, Calendar } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function AttendancePage() {
  const router = useRouter()
  const params = useParams()
  const [mounted, setMounted] = useState(false)
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split("T")[0])
  const [attendance, setAttendance] = useState<Record<string, boolean>>({})
  const { toast } = useToast()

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

  const handleAttendanceToggle = (studentId: string) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: !prev[studentId],
    }))
  }

  const handleSave = () => {
    toast({
      title: "Attendance Saved",
      description: `Attendance for ${attendanceDate} has been recorded successfully.`,
    })
  }

  const presentCount = Object.values(attendance).filter(Boolean).length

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
          <h1 className="text-3xl font-bold text-balance mb-2">Attendance Tracking</h1>
          <p className="text-muted-foreground">
            {course.code} - {course.name}
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Record Attendance</CardTitle>
                <CardDescription>Mark students present or absent for today's class</CardDescription>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <input
                    type="date"
                    value={attendanceDate}
                    onChange={(e) => setAttendanceDate(e.target.value)}
                    className="px-3 py-2 border rounded-md text-sm"
                  />
                </div>
                <Button onClick={handleSave}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Attendance
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-4 bg-accent/50 rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">
                  Present: {presentCount} / {students.length}
                </span>
                <span className="text-muted-foreground">
                  Attendance Rate: {students.length > 0 ? Math.round((presentCount / students.length) * 100) : 0}%
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {students.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <Checkbox
                      checked={attendance[student.id] || false}
                      onCheckedChange={() => handleAttendanceToggle(student.id)}
                    />
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={student.profileImage || "/placeholder.svg"} alt={student.name} />
                      <AvatarFallback>
                        {student.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{student.name}</h3>
                        <Badge variant="outline">{student.studentId}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{student.email}</p>
                    </div>
                  </div>
                  <div>
                    {student.attendance && (
                      <Badge variant={student.attendance >= 80 ? "default" : "destructive"}>
                        Overall: {student.attendance}%
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
