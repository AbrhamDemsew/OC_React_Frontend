"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Search, Calendar, CheckCircle2, Clock } from "lucide-react"
import { dataStore } from "@/lib/data-store"

export function SemesterTracking() {
  const [studentId, setStudentId] = useState("")
  const [student, setStudent] = useState<any>(null)
  const [enrollments, setEnrollments] = useState<any[]>([])

  const handleSearch = () => {
    const foundStudent = dataStore.getStudentByStudentId(studentId)
    if (foundStudent) {
      setStudent(foundStudent)
      const studentEnrollments = dataStore.getSemesterEnrollmentsByStudentId(foundStudent.id)
      setEnrollments(studentEnrollments.sort((a, b) => b.year - a.year || (b.semester === "Fall" ? 1 : -1)))
    } else {
      setStudent(null)
      setEnrollments([])
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "enrolled":
        return "default"
      case "completed":
        return "secondary"
      case "withdrawn":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "enrolled":
        return <Clock className="h-4 w-4" />
      case "completed":
        return <CheckCircle2 className="h-4 w-4" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Semester Enrollment Tracking</h2>
        <p className="text-muted-foreground">Track student enrollment status across semesters</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search Student
          </CardTitle>
          <CardDescription>Enter student ID to view enrollment history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="search" className="sr-only">
                Student ID
              </Label>
              <Input
                id="search"
                placeholder="Enter Student ID (e.g., 2024-00001)"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch}>
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {student && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Student Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <img
                  src={student.photoUrl || "/placeholder.svg"}
                  alt={`${student.firstName} ${student.lastName}`}
                  className="h-16 w-16 rounded-lg object-cover border-2 border-border"
                />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {student.firstName} {student.lastName}
                  </h3>
                  <p className="text-sm text-muted-foreground">{student.studentId}</p>
                  <p className="text-sm text-muted-foreground">
                    {student.program} - Year {student.yearLevel}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Enrollment History
              </CardTitle>
              <CardDescription>Semester-by-semester enrollment tracking</CardDescription>
            </CardHeader>
            <CardContent>
              {enrollments.length > 0 ? (
                <div className="space-y-4">
                  {enrollments.map((enrollment) => (
                    <div
                      key={enrollment.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border bg-card"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                          <Calendar className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">
                            {enrollment.semester} {enrollment.year}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {enrollment.totalCredits} credits • Enrolled on{" "}
                            {new Date(enrollment.enrollmentDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <Badge variant={getStatusColor(enrollment.status)} className="gap-1">
                        {getStatusIcon(enrollment.status)}
                        {enrollment.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">No enrollment history found</div>
              )}
            </CardContent>
          </Card>

          {/* Summary Statistics */}
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Total Semesters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{enrollments.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Enrollment periods</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Completed Semesters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">
                  {enrollments.filter((e) => e.status === "completed").length}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Successfully completed</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Total Credits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">
                  {enrollments.reduce((sum, e) => sum + e.totalCredits, 0)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Across all semesters</p>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {!student && studentId && (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No student found with ID: {studentId}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
