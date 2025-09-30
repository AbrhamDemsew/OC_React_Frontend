"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import { StudentHeader } from "@/components/student/student-header"
import { CourseRegistration } from "@/components/student/course-registration"
import { mockStudentProfile, mockAvailableCourses, mockAcademicHistory } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function RegistrationPage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const user = getCurrentUser()
    if (!user || user.role !== "student") {
      router.push("/")
    }
  }, [router])

  if (!mounted) {
    return null
  }

  const enrolledCourses = mockAcademicHistory.filter((course) => course.status === "in-progress")

  return (
    <div className="min-h-screen bg-background">
      <StudentHeader
        profile={mockStudentProfile}
        onLogout={() => {
          logout()
          router.push("/")
        }}
      />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <Button asChild variant="ghost" className="mb-4">
          <Link href="/student/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-balance mb-2">Course Registration</h1>
          <p className="text-muted-foreground">Browse and register for available courses</p>
        </div>

        <CourseRegistration availableCourses={mockAvailableCourses} enrolledCourses={enrolledCourses} />
      </main>
    </div>
  )
}
