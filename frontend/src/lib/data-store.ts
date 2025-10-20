"use client"

import {
  mockStudents,
  mockCourses,
  mockSections,
  mockRegistrations,
  mockAddDropRequests,
  mockPayments,
  mockGrades,
  mockSemesterEnrollments,
} from "./mock-datas"
import type {
  Student,
  Course,
  CourseSection,
  Registration,
  AddDropRequest,
  Payment,
  Grade,
  SemesterEnrollment,
} from "./types"

// In-memory data store (simulating a database)
class DataStore {
  private students: Student[] = [...mockStudents]
  private courses: Course[] = [...mockCourses]
  private sections: CourseSection[] = [...mockSections]
  private registrations: Registration[] = [...mockRegistrations]
  private addDropRequests: AddDropRequest[] = [...mockAddDropRequests]
  private payments: Payment[] = [...mockPayments]
  private grades: Grade[] = [...mockGrades]
  private semesterEnrollments: SemesterEnrollment[] = [...mockSemesterEnrollments]

  // Students
  getStudents() {
    return this.students
  }

  getStudentById(id: string) {
    return this.students.find((s) => s.id === id)
  }

  getStudentByStudentId(studentId: string) {
    return this.students.find((s) => s.studentId === studentId)
  }

  addStudent(student: Student) {
    this.students.push(student)
  }

  // Courses
  getCourses() {
    return this.courses
  }

  getCourseById(id: string) {
    return this.courses.find((c) => c.id === id)
  }

  // Sections
  getSections() {
    return this.sections
  }

  getSectionById(id: string) {
    return this.sections.find((s) => s.id === id)
  }

  updateSection(id: string, updates: Partial<CourseSection>) {
    const index = this.sections.findIndex((s) => s.id === id)
    if (index !== -1) {
      this.sections[index] = { ...this.sections[index], ...updates }
    }
  }

  // Registrations
  getRegistrations() {
    return this.registrations
  }

  getRegistrationsByStudentId(studentId: string) {
    return this.registrations.filter((r) => r.studentId === studentId && r.status === "enrolled")
  }

  addRegistration(registration: Registration) {
    this.registrations.push(registration)
  }

  updateRegistration(id: string, updates: Partial<Registration>) {
    const index = this.registrations.findIndex((r) => r.id === id)
    if (index !== -1) {
      this.registrations[index] = { ...this.registrations[index], ...updates }
    }
  }

  // Add/Drop Requests
  getAddDropRequests() {
    return this.addDropRequests
  }

  getPendingAddDropRequests() {
    return this.addDropRequests.filter((r) => r.status === "pending")
  }

  updateAddDropRequest(id: string, updates: Partial<AddDropRequest>) {
    const index = this.addDropRequests.findIndex((r) => r.id === id)
    if (index !== -1) {
      this.addDropRequests[index] = { ...this.addDropRequests[index], ...updates }
    }
  }

  // Payments
  getPayments() {
    return this.payments
  }

  getPaymentsByStudentId(studentId: string) {
    return this.payments.filter((p) => p.studentId === studentId)
  }

  updatePayment(id: string, updates: Partial<Payment>) {
    const index = this.payments.findIndex((p) => p.id === id)
    if (index !== -1) {
      this.payments[index] = { ...this.payments[index], ...updates }
    }
  }

  // Create a payment and push to store
  createPayment(payment: Payment) {
    this.payments.push(payment)
  }

  // Approve a payment: mark payment verified and set student's registrationState to approved
  approvePayment(paymentId: string, verifiedBy: string) {
    const pIndex = this.payments.findIndex((p) => p.id === paymentId)
    if (pIndex !== -1) {
      this.payments[pIndex] = { ...this.payments[pIndex], status: "verified", verifiedBy }
      const student = this.getStudentById(this.payments[pIndex].studentId)
      if (student) {
        student.registrationState = "approved"
        // Mark student active upon approval
        student.status = "active"
      }
    }
  }

  // Methods for grades
  getGrades() {
    return this.grades
  }

  getGradesByStudentId(studentId: string) {
    return this.grades.filter((g) => g.studentId === studentId)
  }

  // Methods for semester enrollments
  getSemesterEnrollments() {
    return this.semesterEnrollments
  }

  getSemesterEnrollmentsByStudentId(studentId: string) {
    return this.semesterEnrollments.filter((s) => s.studentId === studentId)
  }

  addSemesterEnrollment(enrollment: SemesterEnrollment) {
    this.semesterEnrollments.push(enrollment)
  }
}

// Singleton instance
export const dataStore = new DataStore()
