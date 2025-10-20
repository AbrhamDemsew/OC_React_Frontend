"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, Search, User, BookOpen, Calendar, AlertCircle, Plus, Minus, Trash2, Clock } from "lucide-react"
import { dataStore } from "@/lib/data-store"
import type { Student, CourseSection, Course, Registration } from "@/lib/types"

export function AddDropRequests() {
  const [studentId, setStudentId] = useState("")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [selectedCourseToAdd, setSelectedCourseToAdd] = useState<string>("")
  const [selectedCourseToDropId, setSelectedCourseToDropId] = useState<string>("")
  const [transactionNotes, setTransactionNotes] = useState("")
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [transactionHistory, setTransactionHistory] = useState<
    Array<{
      id: string
      type: "add" | "drop"
      studentName: string
      courseName: string
      timestamp: string
      notes: string
    }>
  >([])

  const handleSearchStudent = () => {
    const student = dataStore.getStudentByStudentId(studentId)
    if (student) {
      setSelectedStudent(student)
      setMessage(null)
    } else {
      setSelectedStudent(null)
      setMessage({ type: "error", text: "Student not found" })
    }
  }

  const getEnrolledCourses = (): Array<{ registration: Registration; section: CourseSection; course: Course }> => {
    if (!selectedStudent) return []
    const registrations = dataStore.getRegistrationsByStudentId(selectedStudent.id)
    return registrations
      .map((reg) => {
        const section = dataStore.getSectionById(reg.sectionId)
        if (!section) return null
        const course = dataStore.getCourseById(section.courseId)
        if (!course) return null
        return { registration: reg, section, course }
      })
      .filter(Boolean) as Array<{ registration: Registration; section: CourseSection; course: Course }>
  }

  const getAvailableCourses = (): Array<{ section: CourseSection; course: Course }> => {
    if (!selectedStudent) return []
    const enrolledSectionIds = getEnrolledCourses().map((e) => e.section.id)
    const allSections = dataStore.getSections()

    return allSections
      .filter((section) => !enrolledSectionIds.includes(section.id) && section.enrolled < section.capacity)
      .map((section) => {
        const course = dataStore.getCourseById(section.courseId)
        if (!course) return null
        return { section, course }
      })
      .filter(Boolean) as Array<{ section: CourseSection; course: Course }>
  }

  const validateAddCourse = (sectionId: string): { valid: boolean; reason?: string } => {
    if (!selectedStudent) return { valid: false, reason: "No student selected" }

    const section = dataStore.getSectionById(sectionId)
    if (!section) return { valid: false, reason: "Section not found" }

    const course = dataStore.getCourseById(section.courseId)
    if (!course) return { valid: false, reason: "Course not found" }

    // Check capacity
    if (section.enrolled >= section.capacity) {
      return { valid: false, reason: "Section is full" }
    }

    // Check if already enrolled
    const registrations = dataStore.getRegistrationsByStudentId(selectedStudent.id)
    const alreadyEnrolled = registrations.some((r) => r.sectionId === sectionId)
    if (alreadyEnrolled) {
      return { valid: false, reason: "Student already enrolled in this section" }
    }

    // Check prerequisites
    const completedCourseIds = registrations
      .filter((r) => r.status === "enrolled" || r.status === "completed")
      .map((r) => {
        const sec = dataStore.getSectionById(r.sectionId)
        return sec?.courseId
      })
      .filter(Boolean) as string[]

    const missingPrereqs = course.prerequisites.filter((prereqId) => !completedCourseIds.includes(prereqId))
    if (missingPrereqs.length > 0) {
      const prereqNames = missingPrereqs
        .map((id) => {
          const prereqCourse = dataStore.getCourseById(id)
          return prereqCourse?.courseCode
        })
        .join(", ")
      return { valid: false, reason: `Missing prerequisites: ${prereqNames}` }
    }

    // Check schedule conflicts
    for (const reg of registrations) {
      const enrolledSection = dataStore.getSectionById(reg.sectionId)
      if (enrolledSection && enrolledSection.schedule === section.schedule) {
        return { valid: false, reason: "Schedule conflict with existing enrollment" }
      }
    }

    return { valid: true }
  }

  const handleAddCourse = () => {
    if (!selectedStudent || !selectedCourseToAdd) return

    const validation = validateAddCourse(selectedCourseToAdd)
    if (!validation.valid) {
      setMessage({ type: "error", text: validation.reason || "Cannot add course" })
      return
    }

    const section = dataStore.getSectionById(selectedCourseToAdd)
    if (!section) return

    const course = dataStore.getCourseById(section.courseId)
    if (!course) return

    // Add registration
    const newRegistration = {
      id: `reg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      studentId: selectedStudent.id,
      sectionId: selectedCourseToAdd,
      registrationDate: new Date().toISOString().split("T")[0],
      status: "enrolled" as const,
    }
    dataStore.addRegistration(newRegistration)
    dataStore.updateSection(selectedCourseToAdd, { enrolled: section.enrolled + 1 })

    // Add to transaction history
    setTransactionHistory([
      {
        id: `trans-${Date.now()}`,
        type: "add",
        studentName: `${selectedStudent.firstName} ${selectedStudent.lastName}`,
        courseName: `${course.courseCode} - ${course.courseName}`,
        timestamp: new Date().toLocaleString(),
        notes: transactionNotes,
      },
      ...transactionHistory,
    ])

    setMessage({
      type: "success",
      text: `Successfully added ${course.courseCode} for ${selectedStudent.firstName} ${selectedStudent.lastName}`,
    })
    setSelectedCourseToAdd("")
    setTransactionNotes("")
  }

  const handleDropCourse = (registrationId: string) => {
    if (!selectedStudent) return

    const registration = dataStore.getRegistrations().find((r) => r.id === registrationId)
    if (!registration) return

    const section = dataStore.getSectionById(registration.sectionId)
    if (!section) return

    const course = dataStore.getCourseById(section.courseId)
    if (!course) return

    // Update registration status
    dataStore.updateRegistration(registrationId, { status: "dropped" })
    dataStore.updateSection(registration.sectionId, { enrolled: Math.max(0, section.enrolled - 1) })

    // Add to transaction history
    setTransactionHistory([
      {
        id: `trans-${Date.now()}`,
        type: "drop",
        studentName: `${selectedStudent.firstName} ${selectedStudent.lastName}`,
        courseName: `${course.courseCode} - ${course.courseName}`,
        timestamp: new Date().toLocaleString(),
        notes: transactionNotes,
      },
      ...transactionHistory,
    ])

    setMessage({
      type: "success",
      text: `Successfully dropped ${course.courseCode} for ${selectedStudent.firstName} ${selectedStudent.lastName}`,
    })
    setTransactionNotes("")
  }

  const enrolledCourses = getEnrolledCourses()
  const availableCourses = getAvailableCourses()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Add/Drop Courses</h2>
        <p className="text-muted-foreground">Process in-person add/drop requests for students</p>
      </div>

      {message && (
        <Alert variant={message.type === "error" ? "destructive" : "default"}>
          {message.type === "success" ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      )}

      {/* Student Search */}
      <Card>
        <CardHeader>
          <CardTitle>Search Student</CardTitle>
          <CardDescription>Enter student ID to begin add/drop process</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder="Enter Student ID (e.g., STU001)"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearchStudent()}
              />
            </div>
            <Button onClick={handleSearchStudent}>
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>

          {selectedStudent && (
            <div className="mt-4 p-4 rounded-lg bg-muted">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selectedStudent.studentId} • {selectedStudent.email}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selectedStudent.program} • Year {selectedStudent.yearLevel}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {selectedStudent && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Current Enrolled Courses */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Current Courses</span>
                <Badge variant="secondary">{enrolledCourses.length}</Badge>
              </CardTitle>
              <CardDescription>Student's currently enrolled courses</CardDescription>
            </CardHeader>
            <CardContent>
              {enrolledCourses.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <BookOpen className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No enrolled courses</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {enrolledCourses.map(({ registration, section, course }) => (
                    <div key={registration.id} className="p-4 rounded-lg border border-border">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline">{course.courseCode}</Badge>
                            <Badge variant="secondary">{course.credits} credits</Badge>
                          </div>
                          <p className="font-medium text-foreground text-sm">{course.courseName}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                            <Calendar className="h-3 w-3" />
                            Section {section.sectionCode} • {section.schedule}
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">Instructor: {section.instructor}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            setSelectedCourseToDropId(registration.id)
                            handleDropCourse(registration.id)
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Add New Course */}
          <Card>
            <CardHeader>
              <CardTitle>Add Course</CardTitle>
              <CardDescription>Select a course to add for the student</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="course-select">Available Courses</Label>
                  <select
                    id="course-select"
                    className="w-full mt-1 px-3 py-2 rounded-md border border-input bg-background text-foreground"
                    value={selectedCourseToAdd}
                    onChange={(e) => setSelectedCourseToAdd(e.target.value)}
                  >
                    <option value="">Select a course...</option>
                    {availableCourses.map(({ section, course }) => (
                      <option key={section.id} value={section.id}>
                        {course.courseCode} - {course.courseName} (Section {section.sectionCode})
                      </option>
                    ))}
                  </select>
                </div>

                {selectedCourseToAdd && (
                  <div className="p-4 rounded-lg border border-border bg-muted/50">
                    {(() => {
                      const section = dataStore.getSectionById(selectedCourseToAdd)
                      const course = section ? dataStore.getCourseById(section.courseId) : null
                      const validation = validateAddCourse(selectedCourseToAdd)

                      if (!section || !course) return null

                      return (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{course.courseCode}</Badge>
                            <Badge variant="secondary">{course.credits} credits</Badge>
                          </div>
                          <p className="font-medium text-foreground text-sm">{course.courseName}</p>
                          <div className="text-xs text-muted-foreground space-y-1">
                            <p>Section {section.sectionCode}</p>
                            <p>Schedule: {section.schedule}</p>
                            <p>Instructor: {section.instructor}</p>
                            <p>Room: {section.room}</p>
                            <p>
                              Capacity: {section.enrolled}/{section.capacity}
                            </p>
                          </div>

                          {!validation.valid && (
                            <div className="flex items-center gap-1 text-xs text-destructive mt-2">
                              <AlertCircle className="h-3 w-3" />
                              {validation.reason}
                            </div>
                          )}
                        </div>
                      )
                    })()}
                  </div>
                )}

                <div>
                  <Label htmlFor="notes">Transaction Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Add any notes about this transaction..."
                    value={transactionNotes}
                    onChange={(e) => setTransactionNotes(e.target.value)}
                    className="mt-1"
                    rows={3}
                  />
                </div>

                <Button
                  onClick={handleAddCourse}
                  disabled={!selectedCourseToAdd || !validateAddCourse(selectedCourseToAdd).valid}
                  className="w-full gap-2"
                >
                  <Plus className="h-4 w-4" />
                  Add Course
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Transaction History */}
      {transactionHistory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>Recent add/drop transactions processed today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {transactionHistory.slice(0, 10).map((transaction) => (
                <div key={transaction.id} className="p-4 rounded-lg border border-border">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={transaction.type === "add" ? "default" : "secondary"}>
                          {transaction.type === "add" ? (
                            <Plus className="h-3 w-3 mr-1" />
                          ) : (
                            <Minus className="h-3 w-3 mr-1" />
                          )}
                          {transaction.type.toUpperCase()}
                        </Badge>
                        <Badge variant="outline">
                          <Clock className="h-3 w-3 mr-1" />
                          {transaction.timestamp}
                        </Badge>
                      </div>
                      <div className="text-sm space-y-1">
                        <p className="text-foreground font-medium">{transaction.studentName}</p>
                        <p className="text-muted-foreground">{transaction.courseName}</p>
                        {transaction.notes && (
                          <p className="text-muted-foreground text-xs italic">{transaction.notes}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
