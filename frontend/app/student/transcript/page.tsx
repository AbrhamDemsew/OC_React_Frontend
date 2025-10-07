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
  const [activeTab, setActiveTab] = useState("transcript")

  const TABS = [
    { key: "transcript", label: "Transcript" },
    { key: "gpa", label: "GPA Summary" },
    { key: "grade", label: "Grade Report" },
    { key: "assessment", label: "Assessment Result" },
    { key: "attendance", label: "Attendance" },
  ]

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
          <h1 className="text-3xl font-bold text-balance mb-2">Academic History</h1>
          <p className="text-muted-foreground">Here&apos;s is your academic History</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-6 mb-8 border-b border-muted pb-2">
          {TABS.map(tab => (
            <button
              key={tab.key}
              className={`text-lg font-medium px-4 py-1 rounded-lg transition-all ${activeTab === tab.key ? "bg-transparent border border-white text-white" : "text-white/80 hover:text-white"}`}
              style={activeTab === tab.key ? { boxShadow: "0 0 0 2px #fff" } : {}}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "transcript" && (
          <TranscriptView profile={mockStudentProfile} history={mockAcademicHistory} />
        )}
        {activeTab === "gpa" && <GPASummaryPanel />}
        {activeTab === "grade" && <GradeReportPanel />}
        {activeTab === "assessment" && <AssessmentResultPanel />}
        {activeTab === "attendance" && <AttendancePanel />}
      </main>
    </div>
  )
}
  const TABS = [
    { key: "transcript", label: "Transcript" },
    { key: "gpa", label: "GPA Summary" },
    { key: "grade", label: "Grade Report" },
    { key: "assessment", label: "Assessment Result" },
    { key: "attendance", label: "Attendance" },
  ]

  function GPASummaryPanel() {
    return (
      <div className="max-w-xl mx-auto border rounded-xl p-8 mt-8">
        <h2 className="text-2xl font-bold text-center mb-4">Grade Point Average (GPA) Summary</h2>
        <hr className="mb-6" />
        <div className="space-y-4 text-lg">
          <div className="flex justify-between"><span>Academic status:</span> <span className="font-bold">Promoted</span></div>
          <div className="flex justify-between"><span>Semester GPA:</span> <span className="font-bold">4.0</span></div>
          <div className="flex justify-between"><span>Cumulative GPA:</span> <span className="font-bold">3.75</span></div>
        </div>
      </div>
    )
  }

  function GradeReportPanel() {
    return (
      <div className="max-w-xl mx-auto border rounded-xl p-8 mt-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Grade Report</h2>
        <p className="text-muted-foreground">(Attach details or images for implementation)</p>
      </div>
    )
  }

  function AssessmentResultPanel() {
    return (
      <div className="max-w-xl mx-auto border rounded-xl p-8 mt-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Assessment Result</h2>
        <p className="text-muted-foreground">(Attach details or images for implementation)</p>
      </div>
    )
  }

  function AttendancePanel() {
    return (
      <div className="max-w-3xl mx-auto border rounded-xl p-8 mt-8">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Course</th>
              <th className="py-2">Instructor</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td>Fundamental of Software Enginerring</td>
              <td>Chala Gemeda</td>
              <td>Present: 11<br />Percentage: 100%</td>
            </tr>
            <tr className="border-b">
              <td>Applied Mathematic I</td>
              <td>Segni Yemaneh</td>
              <td>Present: 17<br />Percentage: 100%</td>
            </tr>
            <tr className="border-b">
              <td>Communication English</td>
              <td>Jemal Kemale</td>
              <td>Present: 15<br />Percentage: 95%</td>
            </tr>
            <tr className="border-b">
              <td>General Chemistry</td>
              <td>Mahetebe Chala</td>
              <td>Present: 10<br />Percentage: 100%</td>
            </tr>
            <tr>
              <td>General Physics</td>
              <td>Hundaole Tola</td>
              <td>Present: 10<br />Percentage: 100%</td>
            </tr>
          </tbody>
        </table>
      </div>
    )
  }
