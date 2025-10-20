// Database types for the Student Registration Portal

export interface Student {
  id: string
  studentId: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  address?: string
  photoUrl?: string
  program: string
  department?: string
  yearLevel: number
  // registrationState reflects whether the registration/payment is pending or approved
  registrationState?: "pending" | "approved"
  // entryYear represents the academic entry year for the student (e.g., 2025)
  entryYear?: string
  semester?: number
  status: "active" | "inactive" | "graduated"
  enrollmentDate: string
}

export interface Course {
  id: string
  courseCode: string
  courseName: string
  credits: number
  department: string
  prerequisites: string[] // Array of course IDs
}

export interface CourseSection {
  id: string
  courseId: string
  sectionCode: string
  semester: string
  year: number
  instructor: string
  schedule: string
  room: string
  capacity: number
  enrolled: number
}

export interface Registration {
  id: string
  studentId: string
  sectionId: string
  registrationDate: string
  status: "enrolled" | "dropped" | "completed"
  grade?: string
}

export interface AddDropRequest {
  id: string
  studentId: string
  requestType: "add" | "drop"
  sectionId: string
  requestDate: string
  status: "pending" | "approved" | "rejected"
  processedBy?: string
  processedDate?: string
  notes?: string
}

export interface Payment {
  id: string
  studentId: string
  amount: number
  paymentType: "registration" | "add-drop" | "late-fee"
  paymentDate: string
  status: "pending" | "verified" | "failed"
  referenceNumber: string
  verifiedBy?: string
}

export interface Grade {
  id: string
  studentId: string
  sectionId: string
  semester: string
  year: number
  grade: string
  gradePoints: number
  remarks: string
}

export interface Transcript {
  studentId: string
  grades: Grade[]
  totalCredits: number
  gpa: number
}

export interface SemesterEnrollment {
  id: string
  studentId: string
  semester: string
  year: number
  status: "enrolled" | "completed" | "withdrawn"
  totalCredits: number
  enrollmentDate: string
}
