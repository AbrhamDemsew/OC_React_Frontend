"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Search, Plus, AlertCircle, CheckCircle2, Users, BookOpen } from "lucide-react"
import { dataStore } from "@/lib/data-store"
import type { Student, CourseSection, Course, Registration } from "@/lib/types"

export function RegisterStudent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [selectedSections, setSelectedSections] = useState<string[]>([])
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

  const checkPrerequisites = (course: Course, studentId: string): { met: boolean; missing: string[] } => {
    if (course.prerequisites.length === 0) {
      return { met: true, missing: [] }
    }

    const studentRegistrations = dataStore.getRegistrationsByStudentId(studentId)
    const completedCourseIds = studentRegistrations
      .filter((r) => r.status === "enrolled" || r.status === "completed")
      .map((r) => {
        const section = dataStore.getSectionById(r.sectionId)
        return section?.courseId
      })
      .filter(Boolean) as string[]

    const missingPrereqs = course.prerequisites.filter((prereqId) => !completedCourseIds.includes(prereqId))

    return {
      met: missingPrereqs.length === 0,
      missing: missingPrereqs,
    }
  }

  const checkCapacity = (section: CourseSection): boolean => {
    return section.enrolled < section.capacity
  }

  const isAlreadyEnrolled = (sectionId: string): boolean => {
    if (!selectedStudent) return false
    const registrations = dataStore.getRegistrationsByStudentId(selectedStudent.id)
    return registrations.some((r) => r.sectionId === sectionId)
  }

  const hasScheduleConflict = (newSection: CourseSection): boolean => {
    if (!selectedStudent) return false
    const registrations = dataStore.getRegistrationsByStudentId(selectedStudent.id)

    for (const reg of registrations) {
      const section = dataStore.getSectionById(reg.sectionId)
      if (section && section.schedule === newSection.schedule) {
        return true
      }
    }
    return false
  }

  const toggleSection = (sectionId: string) => {
    setSelectedSections((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId],
    )
  }

  const handleRegister = () => {
    if (!selectedStudent || selectedSections.length === 0) {
      setMessage({ type: "error", text: "Please select at least one course section." })
      return
    }

    let hasErrors = false
    const errors: string[] = []

    for (const sectionId of selectedSections) {
      const section = dataStore.getSectionById(sectionId)
      if (!section) continue

      const course = dataStore.getCourseById(section.courseId)
      if (!course) continue

      // Check prerequisites
      const prereqCheck = checkPrerequisites(course, selectedStudent.id)
      if (!prereqCheck.met) {
        hasErrors = true
        errors.push(`${course.courseCode}: Missing prerequisites`)
        continue
      }

      // Check capacity
      if (!checkCapacity(section)) {
        hasErrors = true
        errors.push(`${course.courseCode} Section ${section.sectionCode}: Section is full`)
        continue
      }

      // Check if already enrolled
      if (isAlreadyEnrolled(sectionId)) {
        hasErrors = true
        errors.push(`${course.courseCode}: Student already enrolled`)
        continue
      }

      // Check schedule conflict
      if (hasScheduleConflict(section)) {
        hasErrors = true
        errors.push(`${course.courseCode}: Schedule conflict`)
        continue
      }

      // Register the student
      const newRegistration: Registration = {
        id: `reg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        studentId: selectedStudent.id,
        sectionId: sectionId,
        registrationDate: new Date().toISOString().split("T")[0],
        status: "enrolled",
      }

      dataStore.addRegistration(newRegistration)
      dataStore.updateSection(sectionId, { enrolled: section.enrolled + 1 })
    }

    if (hasErrors) {
      setMessage({
        type: "error",
        text: `Some registrations failed: ${errors.join(", ")}`,
      })
    } else {
      setMessage({
        type: "success",
        text: `Successfully registered ${selectedStudent.firstName} ${selectedStudent.lastName} for ${selectedSections.length} course(s).`,
      })
      setSelectedSections([])
    }
  }

  const sections = dataStore.getSections()
  const courses = dataStore.getCourses()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Register Student for Courses</h2>
        <p className="text-muted-foreground">Search for a student and enroll them in course sections</p>
      </div>

      {/* Student Search */}
      <Card>
        <CardHeader>
          <CardTitle>Find Student</CardTitle>
          <CardDescription>Enter the student ID to begin registration</CardDescription>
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

      {/* Course Selection */}
      {selectedStudent && (
        <Card>
          <CardHeader>
            <CardTitle>Available Course Sections</CardTitle>
            <CardDescription>Select courses to register the student</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sections.map((section) => {
                const course = courses.find((c) => c.id === section.courseId)
                if (!course) return null

                const prereqCheck = checkPrerequisites(course, selectedStudent.id)
                const hasCapacity = checkCapacity(section)
                const alreadyEnrolled = isAlreadyEnrolled(section.id)
                const scheduleConflict = hasScheduleConflict(section)
                const canEnroll = prereqCheck.met && hasCapacity && !alreadyEnrolled && !scheduleConflict
                const isSelected = selectedSections.includes(section.id)

                return (
                  <div
                    key={section.id}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      isSelected
                        ? "border-primary bg-primary/5"
                        : canEnroll
                          ? "border-border hover:border-muted-foreground cursor-pointer"
                          : "border-border bg-muted/50 opacity-60"
                    }`}
                    onClick={() => canEnroll && toggleSection(section.id)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground">
                            {course.courseCode} - {course.courseName}
                          </h3>
                          <Badge variant="outline" className="text-xs">
                            Section {section.sectionCode}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <BookOpen className="h-3 w-3" />
                            {course.credits} credits
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {section.enrolled}/{section.capacity} enrolled
                          </div>
                          <div>{section.schedule}</div>
                          <div>{section.room}</div>
                          <div className="col-span-2">Instructor: {section.instructor}</div>
                        </div>

                        {/* Validation Messages */}
                        <div className="mt-2 space-y-1">
                          {!prereqCheck.met && (
                            <div className="flex items-center gap-1 text-xs text-destructive">
                              <AlertCircle className="h-3 w-3" />
                              Missing prerequisites:{" "}
                              {prereqCheck.missing
                                .map((id) => {
                                  const prereqCourse = courses.find((c) => c.id === id)
                                  return prereqCourse?.courseCode
                                })
                                .join(", ")}
                            </div>
                          )}
                          {!hasCapacity && (
                            <div className="flex items-center gap-1 text-xs text-destructive">
                              <AlertCircle className="h-3 w-3" />
                              Section is full
                            </div>
                          )}
                          {alreadyEnrolled && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <CheckCircle2 className="h-3 w-3" />
                              Already enrolled
                            </div>
                          )}
                          {scheduleConflict && (
                            <div className="flex items-center gap-1 text-xs text-destructive">
                              <AlertCircle className="h-3 w-3" />
                              Schedule conflict
                            </div>
                          )}
                        </div>
                      </div>

                      {canEnroll && (
                        <Button
                          variant={isSelected ? "default" : "outline"}
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleSection(section.id)
                          }}
                        >
                          {isSelected ? "Selected" : "Select"}
                        </Button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {selectedSections.length > 0 && (
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">{selectedSections.length} course(s) selected</p>
                    <p className="text-sm text-muted-foreground">
                      Total credits:{" "}
                      {selectedSections.reduce((total, sectionId) => {
                        const section = sections.find((s) => s.id === sectionId)
                        const course = section ? courses.find((c) => c.id === section.courseId) : null
                        return total + (course?.credits || 0)
                      }, 0)}
                    </p>
                  </div>
                  <Button onClick={handleRegister} size="lg" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Register Student
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Messages */}
      {message && (
        <Alert variant={message.type === "error" ? "destructive" : "default"}>
          {message.type === "success" ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
