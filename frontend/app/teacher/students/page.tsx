"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import { TeacherHeader } from "@/components/teacher/teacher-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { mockTeacherProfile, mockCourseStudents } from "@/lib/mock-data"
import { Search, TrendingUp, TrendingDown, Minus } from "lucide-react"

export default function TeacherStudentsPage() {
  const router = useRouter()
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

  // Combine all students from all courses
  const allStudents = Object.values(mockCourseStudents).flat()
  const uniqueStudents = Array.from(new Map(allStudents.map((s) => [s.id, s])).values())

  const filteredStudents = uniqueStudents.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getPerformanceTrend = (grade?: string) => {
    if (!grade) return null
    const gradeValue = grade.charCodeAt(0)
    if (gradeValue <= 66) return "up" // A or B
    if (gradeValue <= 68) return "stable" // C or D
    return "down" // F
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Student Progress Monitoring</h1>
          <p className="text-muted-foreground">Track performance across all your courses</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Students</CardTitle>
            <CardDescription>Monitor individual student performance and attendance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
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
              {filteredStudents.map((student) => {
                const trend = getPerformanceTrend(student.overallGrade)
                return (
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
                        <p className="text-sm text-muted-foreground">{student.department}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {student.attendance && (
                        <div className="text-center">
                          <p className="text-xs text-muted-foreground mb-1">Attendance</p>
                          <Badge variant={student.attendance >= 80 ? "default" : "destructive"}>
                            {student.attendance}%
                          </Badge>
                        </div>
                      )}
                      {student.midtermGrade && (
                        <div className="text-center">
                          <p className="text-xs text-muted-foreground mb-1">Midterm</p>
                          <Badge variant="secondary">{student.midtermGrade}</Badge>
                        </div>
                      )}
                      {student.finalGrade && (
                        <div className="text-center">
                          <p className="text-xs text-muted-foreground mb-1">Final</p>
                          <Badge variant="secondary">{student.finalGrade}</Badge>
                        </div>
                      )}
                      {student.overallGrade && (
                        <div className="text-center">
                          <p className="text-xs text-muted-foreground mb-1">Overall</p>
                          <div className="flex items-center gap-1">
                            <Badge>{student.overallGrade}</Badge>
                            {trend === "up" && <TrendingUp className="h-4 w-4 text-green-600" />}
                            {trend === "down" && <TrendingDown className="h-4 w-4 text-red-600" />}
                            {trend === "stable" && <Minus className="h-4 w-4 text-yellow-600" />}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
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
