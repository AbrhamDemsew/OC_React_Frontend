"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import { StudentHeader } from "@/components/student/student-header"
import { StudentStats } from "@/components/student/student-stats"
import { CurrentCourses } from "@/components/student/current-courses"
import { AcademicOverview } from "@/components/student/academic-overview"
import { QuickActions } from "@/components/student/quick-actions"
import { mockStudentProfile, mockAcademicHistory } from "@/lib/mock-data"
import { Loader2 } from "lucide-react"

export default function StudentDashboard() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    console.log("[v0] Student dashboard - checking authentication")
    const checkAuth = () => {
      if (typeof window === "undefined" || !window.localStorage) {
        console.log("[v0] localStorage not available")
        return
      }

      const userJson = localStorage.getItem("currentUser")
      console.log("[v0] Raw localStorage data:", userJson)

      const user = getCurrentUser()
      console.log("[v0] Parsed user:", user)

      if (!user || user.role !== "student") {
        console.log("[v0] No valid student user found, redirecting to login")
        router.push("/")
      } else {
        console.log("[v0] Student authenticated successfully")
        setIsAuthenticated(true)
      }
      setIsLoading(false)
    }

    const timer = setTimeout(checkAuth, 200)
    return () => clearTimeout(timer)
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  const currentCourses = mockAcademicHistory.filter((course) => course.status === "in-progress")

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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance mb-2">
            Welcome back, {mockStudentProfile.name.split(" ")[0]}!
          </h1>
          <p className="text-muted-foreground">Here's your academic overview</p>
        </div>

        <StudentStats profile={mockStudentProfile} currentCourses={currentCourses.length} />

        <div className="grid gap-6 lg:grid-cols-3 mt-6">
          <div className="lg:col-span-2 space-y-6">
            <CurrentCourses courses={currentCourses} />
            <AcademicOverview history={mockAcademicHistory} />
          </div>
          <div>
            <QuickActions />
          </div>
        </div>
      </main>
    </div>
  )
}
