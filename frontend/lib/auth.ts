// Authentication utilities and mock user data
export type UserRole = "student" | "teacher" | "admin" | "registration" | "registrial" | "finance"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  studentId?: string
  employeeId?: string
  department?: string
  profileImage?: string
}

// Mock users for demonstration
export const mockUsers: User[] = [
  {
    id: "1",
    email: "student@oromia.edu.et",
    name: "Abebe Kebede",
    role: "student",
    studentId: "OC/2024/001",
    department: "Computer Science",
    profileImage: "/diverse-student-profiles.png",
  },
  {
    id: "2",
    email: "teacher@oromia.edu.et",
    name: "Dr. Chaltu Tadesse",
    role: "teacher",
    employeeId: "EMP-2020-045",
    department: "Computer Science",
    profileImage: "/teacher-profile.png",
  },
  {
    id: "3",
    email: "admin@oromia.edu.et",
    name: "Fikadu Lemma",
    role: "admin",
    employeeId: "ADM-2019-012",
    department: "Registrar Office",
    profileImage: "/admin-profile.png",
  },
  {
    id: "4",
    email: "staff@oromia.edu.et",
    name: "Registration Staff",
    role: "registration",
    department: "Registrar Office",
    profileImage: "/staff-profile.png",
  },
  {
    id: "5",
    email: "finance@oromia.edu.et",
    name: "Finance Department",
    role: "finance",
    department: "Finance",
    profileImage: "/placeholder-logo.png",
  },
  {
    id: "6",
    email: "staff2@oromia.edu.et",
    name: "Registrial Staff",
    role: "registrial",
    department: "Registrar Office",
    profileImage: "/staff-profile.png",
  },
]

// Mock authentication function
export async function authenticateUser(email: string, password: string): Promise<User | null> {
  const user = mockUsers.find((u) => u.email === email)

  if (!user) {
    console.log("[v0] No user found with email:", email)
    return null
  }

  // Validate password based on user role
  const validPassword =
    (user.role === "student" && password === "student123") ||
    (user.role === "teacher" && password === "teacher123") ||
    (user.role === "admin" && password === "admin123") ||
    (user.role === "registration" && password === "staff123")
  || (user.role === "registrial" && password === "clone123")
  || (user.role === "finance" && password === "finance123")

  if (!validPassword) {
    console.log("[v0] Invalid password for user:", email)
    return null
  }

  console.log("[v0] Password validated successfully for:", email)
  return user
}

// Get current user from session (mock implementation)
export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const userJson = localStorage.getItem("currentUser")
  return userJson ? JSON.parse(userJson) : null
}

// Set current user in session
export function setCurrentUser(user: User | null): void {
  if (typeof window === "undefined") return
  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user))
    // Verify the data was written
    const verification = localStorage.getItem("currentUser")
    console.log("[v0] User saved to localStorage, verification:", verification ? "success" : "failed")
  } else {
    localStorage.removeItem("currentUser")
  }
}

// Logout function
export function logout(): void {
  setCurrentUser(null)
}
