"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Search, Calendar, BookOpen, User, Clock, MapPin, GraduationCap, AlertCircle } from "lucide-react"
import { dataStore } from "@/lib/data-store"
import type { Student } from "@/lib/types"

export function ScheduleViewer() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleSearch = () => {
    const student = dataStore.getStudentByStudentId(searchQuery)
    if (student) {
      setSelectedStudent(student)
      setMessage(null)
    } else {
      setSelectedStudent(null)
      setMessage({ type: "error", text: "Student not found. Please check the Student ID." })
    }
  }

  const getStudentSchedule = (studentId: string) => {
    const registrations = dataStore.getRegistrationsByStudentId(studentId)
    return registrations
      .map((reg) => {
        const section = dataStore.getSectionById(reg.sectionId)
        const course = section ? dataStore.getCourseById(section.courseId) : null
        return { registration: reg, section, course }
      })
      .filter((item) => item.section && item.course)
  }

  const calculateTotalCredits = (studentId: string) => {
    const schedule = getStudentSchedule(studentId)
    return schedule.reduce((total, item) => total + (item.course?.credits || 0), 0)
  }

  const groupByDay = (schedule: string) => {
    const days = []
    if (schedule.includes("M")) days.push("Mon")
    if (schedule.includes("T") && !schedule.includes("Th")) days.push("Tue")
    if (schedule.includes("W")) days.push("Wed")
    if (schedule.includes("Th")) days.push("Thu")
    if (schedule.includes("F")) days.push("Fri")
    return days
  }

  const parseSchedule = (schedule: string) => {
    // Extract days and time from schedule string like "MWF 9:00-10:00 AM"
    const parts = schedule.split(" ")
    const days = parts[0]
    const time = parts.slice(1).join(" ")
    return { days, time }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">View Student Schedules</h2>
        <p className="text-muted-foreground">Search for a student to view their current class schedule</p>
      </div>

      {message && (
        <Alert variant={message.type === "error" ? "destructive" : "default"}>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      )}

      {/* Student Search */}
      <Card>
        <CardHeader>
          <CardTitle>Find Student</CardTitle>
          <CardDescription>Enter the student ID to view their schedule</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="studentId" className="sr-only">
                Student ID
              </Label>
              <Input
                id="studentId"
                placeholder="Enter Student ID (e.g., 2024-00001)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch} className="gap-2">
              <Search className="h-4 w-4" />
              Search
            </Button>
          </div>

          {selectedStudent && (
            <div className="mt-4 p-4 rounded-lg bg-muted">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-foreground">
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </p>
                  <p className="text-sm text-muted-foreground">ID: {selectedStudent.studentId}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedStudent.program} - Year {selectedStudent.yearLevel}
                  </p>
                </div>
                <Badge variant="secondary">{selectedStudent.status}</Badge>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Student Schedule */}
      {selectedStudent && (
        <>
          {/* Schedule Summary */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Total Courses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {getStudentSchedule(selectedStudent.id).length}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <GraduationCap className="h-4 w-4" />
                  Total Credits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{calculateTotalCredits(selectedStudent.id)}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Semester
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">Fall 2024</div>
              </CardContent>
            </Card>
          </div>

          {/* Course Schedule */}
          <Card>
            <CardHeader>
              <CardTitle>Class Schedule</CardTitle>
              <CardDescription>
                Current enrolled courses for {selectedStudent.firstName} {selectedStudent.lastName}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {(() => {
                const schedule = getStudentSchedule(selectedStudent.id)
                if (schedule.length === 0) {
                  return (
                    <div className="text-center py-8 text-muted-foreground">
                      <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>No courses enrolled</p>
                    </div>
                  )
                }
                return (
                  <div className="space-y-4">
                    {schedule.map(({ registration, section, course }) => {
                      if (!section || !course) return null
                      const { days, time } = parseSchedule(section.schedule)
                      const dayList = groupByDay(days)

                      return (
                        <div
                          key={registration.id}
                          className="p-4 rounded-lg border border-border hover:border-muted-foreground transition-colors"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h3 className="font-semibold text-foreground">
                                  {course.courseCode} - {course.courseName}
                                </h3>
                                <Badge variant="outline">Section {section.sectionCode}</Badge>
                                <Badge variant="secondary">{course.credits} credits</Badge>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <User className="h-4 w-4" />
                                  <span>{section.instructor}</span>
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <MapPin className="h-4 w-4" />
                                  <span>{section.room}</span>
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <Calendar className="h-4 w-4" />
                                  <span>{dayList.join(", ")}</span>
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <Clock className="h-4 w-4" />
                                  <span>{time}</span>
                                </div>
                              </div>

                              <div className="mt-2 text-xs text-muted-foreground">
                                Registered: {registration.registrationDate}
                              </div>
                            </div>

                            <Badge variant={registration.status === "enrolled" ? "default" : "secondary"}>
                              {registration.status}
                            </Badge>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )
              })()}
            </CardContent>
          </Card>

          {/* Weekly Schedule View */}
          <Card>
            <CardHeader>
              <CardTitle>Weekly Schedule</CardTitle>
              <CardDescription>Visual representation of class times</CardDescription>
            </CardHeader>
            <CardContent>
              {(() => {
                const schedule = getStudentSchedule(selectedStudent.id)
                const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

                return (
                  <div className="space-y-3">
                    {weekDays.map((day) => {
                      const dayClasses = schedule.filter(({ section }) => {
                        if (!section) return false
                        const { days } = parseSchedule(section.schedule)
                        const dayList = groupByDay(days)
                        return dayList.some((d) => day.startsWith(d))
                      })

                      return (
                        <div key={day} className="border border-border rounded-lg p-3">
                          <div className="flex items-start gap-3">
                            <div className="w-24 flex-shrink-0">
                              <p className="font-medium text-foreground">{day}</p>
                            </div>
                            <div className="flex-1">
                              {dayClasses.length === 0 ? (
                                <p className="text-sm text-muted-foreground italic">No classes</p>
                              ) : (
                                <div className="space-y-2">
                                  {dayClasses.map(({ section, course }) => {
                                    if (!section || !course) return null
                                    const { time } = parseSchedule(section.schedule)
                                    return (
                                      <div key={section.id} className="flex items-center gap-2 text-sm">
                                        <Badge variant="outline" className="font-mono">
                                          {time}
                                        </Badge>
                                        <span className="font-medium text-foreground">{course.courseCode}</span>
                                        <span className="text-muted-foreground">{section.room}</span>
                                      </div>
                                    )
                                  })}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )
              })()}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
