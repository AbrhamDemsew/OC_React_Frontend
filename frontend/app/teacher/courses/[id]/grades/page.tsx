"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import { TeacherHeader } from "@/components/teacher/teacher-header"
import { GradeEntryTable } from "@/components/teacher/grade-entry-table"
import { mockTeacherProfile, mockTeacherCourses, mockCourseStudents } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function GradeEntryPage() {
  const router = useRouter()
  const params = useParams()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const user = getCurrentUser()
    if (!user || user.role !== "teacher") {
      router.push("/")
    }
  }, [router])

  if (!mounted) {
    return null
  }

  const courseId = params.id as string
  const course = mockTeacherCourses.find((c) => c.id === courseId)
  const students = mockCourseStudents[courseId] || []

  if (!course) {
    return <div>Course not found</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <TeacherHeader
        profile={mockTeacherProfile}
        onLogout={() => {
          logout()
          router.push("/")
        }}
      />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <Button asChild variant="ghost" className="mb-4">
          <Link href="/teacher/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-balance mb-2">Grade Entry</h1>
          <p className="text-muted-foreground">
            {course.code} - {course.name}
          </p>
        </div>

        <GradeEntryTable course={course} students={students} />
      </main>
    </div>
  )
}
