"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import { StudentHeader } from "@/components/student/student-header"
import { TranscriptView } from "@/components/student/transcript-view"
import { mockStudentProfile, mockAcademicHistory } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download } from "lucide-react"
import Link from "next/link"

export default function TranscriptPage() {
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
        <div className="flex items-center justify-between mb-4">
          <Button asChild variant="ghost">
            <Link href="/student/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        </div>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-balance mb-2">Official Transcript</h1>
          <p className="text-muted-foreground">Complete academic record</p>
        </div>

        <TranscriptView profile={mockStudentProfile} history={mockAcademicHistory} />
      </main>
    </div>
  )
}
