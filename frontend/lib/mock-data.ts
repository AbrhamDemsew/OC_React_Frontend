// Mock data for student academic records
export interface Course {
  id: string
  code: string
  name: string
  credits: number
  semester: string
  year: string
  grade?: string
  gradePoint?: number
  instructor?: string
  schedule?: string
  status?: "completed" | "in-progress" | "available"
}



export const registrationStaff = [
  {
    email: "staff@oromia.edu.et",
    password: "staff123",
    role: "registration"
  }
];



export interface StudentProfile {
  id: string
  studentId: string
  name: string
  email: string
  phone: string
  department: string
  program: string
  yearOfStudy: number
  enrollmentDate: string
  gpa: number
  totalCredits: number
  profileImage: string
  status?: string
}

export const mockStudentProfile: StudentProfile = {
  id: "1",
  studentId: "OC/2024/001",
  name: "Abebe Kebede",
  email: "student@oromia.edu.et",
  phone: "+251 911 234 567",
  department: "Computer Science",
  program: "Bachelor of Science in Computer Science",
  yearOfStudy: 3,
  enrollmentDate: "September 2022",
  gpa: 3.65,
  totalCredits: 96,
  profileImage: "/diverse-student-profiles.png",
}

export const mockAcademicHistory: Course[] = [
  // Year 1, Semester 1
  {
    id: "1",
    code: "CS101",
    name: "Introduction to Programming",
    credits: 4,
    semester: "1",
    year: "2022",
    grade: "A",
    gradePoint: 4.0,
    instructor: "Dr. Chaltu Tadesse",
    status: "completed",
  },
  {
    id: "2",
    code: "MATH101",
    name: "Calculus I",
    credits: 3,
    semester: "1",
    year: "2022",
    grade: "B+",
    gradePoint: 3.5,
    instructor: "Prof. Mulugeta Assefa",
    status: "completed",
  },
  {
    id: "3",
    code: "ENG101",
    name: "English Composition",
    credits: 3,
    semester: "1",
    year: "2022",
    grade: "A-",
    gradePoint: 3.7,
    instructor: "Dr. Sara Mohammed",
    status: "completed",
  },
  // Year 1, Semester 2
  {
    id: "4",
    code: "CS102",
    name: "Data Structures",
    credits: 4,
    semester: "2",
    year: "2023",
    grade: "A",
    gradePoint: 4.0,
    instructor: "Dr. Chaltu Tadesse",
    status: "completed",
  },
  {
    id: "5",
    code: "MATH102",
    name: "Calculus II",
    credits: 3,
    semester: "2",
    year: "2023",
    grade: "B",
    gradePoint: 3.0,
    instructor: "Prof. Mulugeta Assefa",
    status: "completed",
  },
  // Year 2, Semester 1
  {
    id: "6",
    code: "CS201",
    name: "Algorithms",
    credits: 4,
    semester: "1",
    year: "2023",
    grade: "A-",
    gradePoint: 3.7,
    instructor: "Dr. Yohannes Bekele",
    status: "completed",
  },
  {
    id: "7",
    code: "CS202",
    name: "Database Systems",
    credits: 4,
    semester: "1",
    year: "2023",
    grade: "B+",
    gradePoint: 3.5,
    instructor: "Dr. Tigist Hailu",
    status: "completed",
  },
  // Current semester (in progress)
  {
    id: "8",
    code: "CS301",
    name: "Software Engineering",
    credits: 4,
    semester: "1",
    year: "2024",
    instructor: "Dr. Chaltu Tadesse",
    schedule: "Mon/Wed 10:00-11:30 AM",
    status: "in-progress",
  },
  {
    id: "9",
    code: "CS302",
    name: "Computer Networks",
    credits: 3,
    semester: "1",
    year: "2024",
    instructor: "Dr. Dawit Mekonnen",
    schedule: "Tue/Thu 2:00-3:30 PM",
    status: "in-progress",
  },
  {
    id: "10",
    code: "CS303",
    name: "Operating Systems",
    credits: 4,
    semester: "1",
    year: "2024",
    instructor: "Prof. Alemayehu Girma",
    schedule: "Mon/Wed 2:00-3:30 PM",
    status: "in-progress",
  },
]

export const mockAvailableCourses: Course[] = [
  {
    id: "11",
    code: "CS304",
    name: "Artificial Intelligence",
    credits: 4,
    semester: "2",
    year: "2024",
    instructor: "Dr. Yohannes Bekele",
    schedule: "Tue/Thu 10:00-11:30 AM",
    status: "available",
  },
  {
    id: "12",
    code: "CS305",
    name: "Web Development",
    credits: 3,
    semester: "2",
    year: "2024",
    instructor: "Dr. Tigist Hailu",
    schedule: "Mon/Wed 3:00-4:30 PM",
    status: "available",
  },
  {
    id: "13",
    code: "CS306",
    name: "Mobile Application Development",
    credits: 3,
    semester: "2",
    year: "2024",
    instructor: "Dr. Chaltu Tadesse",
    schedule: "Tue/Thu 1:00-2:30 PM",
    status: "available",
  },
  {
    id: "14",
    code: "CS307",
    name: "Machine Learning",
    credits: 4,
    semester: "2",
    year: "2024",
    instructor: "Dr. Dawit Mekonnen",
    schedule: "Mon/Wed 9:00-10:30 AM",
    status: "available",
  },
]

// Teacher-specific data structures
export interface TeacherProfile {
  id: string
  employeeId: string
  name: string
  email: string
  phone: string
  department: string
  title: string
  specialization: string
  officeHours: string
  profileImage: string
  position?: string
  hireDate?: string
  coursesTaught?: string[]
  office?: string
}

export interface StudentRecord {
  id: string
  studentId: string
  name: string
  email: string
  department: string
  profileImage: string
  attendance?: number
  midtermGrade?: string
  finalGrade?: string
  overallGrade?: string
}

export interface TeacherCourse {
  id: string
  code: string
  name: string
  credits: number
  semester: string
  year: string
  schedule: string
  room: string
  enrolledStudents: number
  maxCapacity: number
}

export const mockTeacherProfile: TeacherProfile = {
  id: "2",
  employeeId: "EMP-2020-045",
  name: "Dr. Chaltu Tadesse",
  email: "teacher@oromia.edu.et",
  phone: "+251 911 345 678",
  department: "Computer Science",
  title: "Associate Professor",
  specialization: "Software Engineering & Algorithms",
  officeHours: "Mon/Wed 3:00-5:00 PM",
  profileImage: "/teacher-profile.png",
}

export const mockTeacherCourses: TeacherCourse[] = [
  {
    id: "1",
    code: "CS301",
    name: "Software Engineering",
    credits: 4,
    semester: "1",
    year: "2024",
    schedule: "Mon/Wed 10:00-11:30 AM",
    room: "Room 301",
    enrolledStudents: 45,
    maxCapacity: 50,
  },
  {
    id: "2",
    code: "CS102",
    name: "Data Structures",
    credits: 4,
    semester: "1",
    year: "2024",
    schedule: "Tue/Thu 2:00-3:30 PM",
    room: "Room 205",
    enrolledStudents: 38,
    maxCapacity: 40,
  },
  {
    id: "3",
    code: "CS101",
    name: "Introduction to Programming",
    credits: 4,
    semester: "1",
    year: "2024",
    schedule: "Mon/Wed/Fri 8:00-9:00 AM",
    room: "Lab 101",
    enrolledStudents: 52,
    maxCapacity: 60,
  },
]

export const mockCourseStudents: Record<string, StudentRecord[]> = {
  "1": [
    {
      id: "1",
      studentId: "OC/2024/001",
      name: "Abebe Kebede",
      email: "abebe.k@oromia.edu.et",
      department: "Computer Science",
      profileImage: "/diverse-student-profiles.png",
      attendance: 92,
      midtermGrade: "A",
      finalGrade: "A-",
      overallGrade: "A",
    },
    {
      id: "2",
      studentId: "OC/2024/015",
      name: "Tigist Alemayehu",
      email: "tigist.a@oromia.edu.et",
      department: "Computer Science",
      profileImage: "/diverse-female-student.png",
      attendance: 88,
      midtermGrade: "B+",
      finalGrade: "A-",
      overallGrade: "A-",
    },
    {
      id: "3",
      studentId: "OC/2024/023",
      name: "Dawit Haile",
      email: "dawit.h@oromia.edu.et",
      department: "Computer Science",
      profileImage: "/male-student-studying.png",
      attendance: 95,
      midtermGrade: "A",
      finalGrade: "A",
      overallGrade: "A",
    },
    {
      id: "4",
      studentId: "OC/2024/032",
      name: "Sara Mohammed",
      email: "sara.m@oromia.edu.et",
      department: "Computer Science",
      profileImage: "/female-student-hijab.jpg",
      attendance: 85,
      midtermGrade: "B",
      finalGrade: "B+",
      overallGrade: "B+",
    },
  ],
}

// Admin-specific data structures
export interface AdminProfile {
  id: string
  employeeId: string
  name: string
  email: string
  phone: string
  department: string
  role: string
  profileImage: string
  position?: string
  hireDate?: string
  office?: string
}

export interface StaffMember {
  id: string
  employeeId: string
  name: string
  email: string
  department: string
  title: string
  status: "active" | "inactive"
  profileImage: string
}

export interface EnrollmentStats {
  totalStudents: number
  newEnrollments: number
  activeStudents: number
  graduatingStudents: number
}

export const mockAdminProfile: AdminProfile = {
  id: "3",
  employeeId: "ADM-2019-012",
  name: "Fikadu Lemma",
  email: "admin@oromia.edu.et",
  phone: "+251 911 456 789",
  department: "Registrar Office",
  role: "Registrar",
  profileImage: "/admin-profile.png",
}

export const mockAllStudents: StudentProfile[] = [
  mockStudentProfile,
  {
    id: "2",
    studentId: "OC/2024/015",
    name: "Tigist Alemayehu",
    email: "tigist.a@oromia.edu.et",
    phone: "+251 911 234 568",
    department: "Computer Science",
    program: "Bachelor of Science in Computer Science",
    yearOfStudy: 3,
    enrollmentDate: "September 2022",
    gpa: 3.52,
    totalCredits: 94,
    profileImage: "/diverse-female-student.png",
  },
  {
    id: "3",
    studentId: "OC/2024/023",
    name: "Dawit Haile",
    email: "dawit.h@oromia.edu.et",
    phone: "+251 911 234 569",
    department: "Computer Science",
    program: "Bachelor of Science in Computer Science",
    yearOfStudy: 2,
    enrollmentDate: "September 2023",
    gpa: 3.85,
    totalCredits: 62,
    profileImage: "/male-student-studying.png",
  },
  {
    id: "4",
    studentId: "OC/2024/032",
    name: "Sara Mohammed",
    email: "sara.m@oromia.edu.et",
    phone: "+251 911 234 570",
    department: "Computer Science",
    program: "Bachelor of Science in Computer Science",
    yearOfStudy: 1,
    enrollmentDate: "September 2024",
    gpa: 3.45,
    totalCredits: 30,
    profileImage: "/female-student-hijab.jpg",
  },
]

export const mockAllStaff: StaffMember[] = [
  {
    id: "1",
    employeeId: "EMP-2020-045",
    name: "Dr. Chaltu Tadesse",
    email: "chaltu.t@oromia.edu.et",
    department: "Computer Science",
    title: "Associate Professor",
    status: "active",
    profileImage: "/teacher-profile.png",
  },
  {
    id: "2",
    employeeId: "EMP-2018-032",
    name: "Prof. Mulugeta Assefa",
    email: "mulugeta.a@oromia.edu.et",
    department: "Mathematics",
    title: "Professor",
    status: "active",
    profileImage: "/diverse-professor-lecturing.png",
  },
  {
    id: "3",
    employeeId: "EMP-2021-067",
    name: "Dr. Yohannes Bekele",
    email: "yohannes.b@oromia.edu.et",
    department: "Computer Science",
    title: "Assistant Professor",
    status: "active",
    profileImage: "/male-professor.png",
  },
  {
    id: "4",
    employeeId: "EMP-2019-054",
    name: "Dr. Tigist Hailu",
    email: "tigist.h@oromia.edu.et",
    department: "Computer Science",
    title: "Assistant Professor",
    status: "active",
    profileImage: "/female-professor.png",
  },
]

export const mockEnrollmentStats: EnrollmentStats = {
  totalStudents: 1247,
  newEnrollments: 342,
  activeStudents: 1189,
  graduatingStudents: 287,
}

export const mockAllCourses: TeacherCourse[] = [
  ...mockTeacherCourses,
  {
    id: "4",
    code: "MATH101",
    name: "Calculus I",
    credits: 3,
    semester: "1",
    year: "2024",
    schedule: "Mon/Wed/Fri 9:00-10:00 AM",
    room: "Room 102",
    enrolledStudents: 65,
    maxCapacity: 70,
  },
  {
    id: "5",
    code: "ENG101",
    name: "English Composition",
    credits: 3,
    semester: "1",
    year: "2024",
    schedule: "Tue/Thu 10:00-11:30 AM",
    room: "Room 215",
    enrolledStudents: 48,
    maxCapacity: 50,
  },
]
