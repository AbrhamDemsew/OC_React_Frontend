"use client"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

import { useEffect, useState, useRef } from "react"
// ProfileDropdown must be defined before StudentDashboard
function ProfileDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    if (open) document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        className="rounded-full p-2 hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
        aria-label="Open profile menu"
        onClick={() => setOpen((v) => !v)}
      >
        <User className="h-7 w-7 text-foreground" />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-background border rounded-xl shadow-lg z-50 p-4 flex flex-col gap-3 animate-fade-in">
          <div className="flex flex-col items-center text-center mb-2">
            <Avatar className="h-14 w-14 mb-2">
              <AvatarImage src={mockStudentProfile.profileImage} alt={mockStudentProfile.name} />
              <AvatarFallback>{mockStudentProfile.name[0]}</AvatarFallback>
            </Avatar>
            <span className="font-semibold text-lg">Abebe kebede</span>
            <span className="text-muted-foreground text-sm">software engineer</span>
            <span className="text-muted-foreground text-sm">second year</span>
          </div>
          <button className="flex items-center gap-2 w-full px-3 py-2 rounded-md hover:bg-muted transition text-foreground text-base">
            <User className="h-5 w-5" />
            Change Profile
          </button>
          <button
            className="flex items-center gap-2 w-full px-3 py-2 rounded-md bg-destructive/90 hover:bg-destructive text-white transition text-base"
            onClick={() => {
              document.cookie = "student-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
              localStorage.removeItem("currentUser");
              window.location.href = "/";
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            Logout
          </button>
        </div>
      )}
    </div>
  )
}
import { useRouter } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
// import { StudentHeader } from "@/components/student/student-header"

import { Card, CardContent } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { CheckCircle, BookOpen, Calendar, User, FileText, CreditCard, Dice5 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { mockStudentProfile, mockAcademicHistory } from "@/lib/mock-data"
import { Loader2 } from "lucide-react"
import { CurrentCourses } from "@/components/student/current-courses"

export default function StudentDashboard() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    console.log("Student dashboard - checking authentication")
    const checkAuth = () => {
      if (typeof window === "undefined" || !window.localStorage) {
        console.log("localStorage not available")
        return
      }

      const userJson = localStorage.getItem("currentUser")
      console.log("Raw localStorage data:", userJson)

      const user = getCurrentUser()
      console.log("Parsed user:", user)

      if (!user || user.role !== "student") {
        console.log("No valid student user found, redirecting to login")
        router.push("/")
      } else {
        console.log("Student authenticated successfully")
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
    return null;
  }

  // For demo, assume current courses are those in mockAcademicHistory with status 'in-progress'
  const currentCourses = mockAcademicHistory.filter((course) => course.status === "in-progress");

  return (
    <main className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-1">Welcome back, {mockStudentProfile.name.split(" ")[0]}!</h1>
          <p className="text-muted-foreground">Here&apos;s your academic Overview</p>
        </div>
        <div className="flex items-center gap-4 relative">
          <ThemeToggle />
          <ProfileDropdown />
        </div>


      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardContent className="p-6 flex flex-col items-start justify-between h-full">
            <span className="text-muted-foreground mb-2">Total Credit hour</span>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold">{mockStudentProfile.totalCredits}</span>
              <CreditCard className="h-6 w-6 text-blue-400" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-start justify-between h-full">
            <span className="text-muted-foreground mb-2">Current Courses</span>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold">{currentCourses.length}</span>
              <BookOpen className="h-6 w-6 text-purple-400" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-start justify-between h-full">
            <span className="text-muted-foreground mb-2">Monthly Payment</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-green-400">Paid</span>
              <CheckCircle className="h-6 w-6 text-green-400" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-start justify-between h-full">
            <span className="text-muted-foreground mb-2">Total Absents</span>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold">7</span>
              <Dice5 className="h-6 w-6 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mt-6">
        <div className="lg:col-span-2 space-y-6">
          <CurrentCourses courses={currentCourses} />
        </div>
        {/* Quick Actions Box */}
        <div>
          <Card className="h-full">
            <CardContent className="p-6 flex flex-col h-full">
              <span className="text-lg font-semibold mb-2">Quick Actions</span>
              <span className="text-muted-foreground mb-4">Common tasks and resources</span>
              <div className="flex flex-col gap-3">
                <Button asChild variant="outline" className="w-full justify-start bg-muted/10">
                  <Link href="/student/transcript">
                    <FileText className="mr-2 h-4 w-4" />
                    View Transcript
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start bg-muted/10">
                  <Link href="/student/grades">
                    <Calendar className="mr-2 h-4 w-4" />
                    Check Grade
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start bg-muted/10">
                  <Link href="/student/registration">
                    <CreditCard className="mr-2 h-4 w-4" />
                    Check Payment status
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-muted/10">
                  <User className="mr-2 h-4 w-4" />
                  Attendance
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
