"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import { StudentHeader } from "@/components/student/student-header"
import { TranscriptView } from "@/components/student/transcript-view"
import { HeaderActions } from "@/components/student/header-actions"
import { mockStudentProfile, mockAcademicHistory } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AcademicPage() {
  const router = useRouter()
  // Remove mounted flag
  const [activeTab, setActiveTab] = useState("transcript")

  const TABS = [
    { key: "transcript", label: "Transcript" },
    { key: "gpa", label: "GPA Summary" },
    { key: "grade", label: "Grade Report" },
    { key: "assessment", label: "Assessment Result" },
    { key: "attendance", label: "Attendance" },
  ]

  useEffect(() => {
    const user = getCurrentUser()
    if (!user || user.role !== "student") {
      router.push("/")
    }
  }, [router])

  const [firstName, lastName] = mockStudentProfile.name.split(" ");
  return (
    <div className="min-h-screen bg-background">
      <div className="flex items-center justify-between px-4 pt-6 max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-balance">Academic History</h1>
        <HeaderActions
          imagePreview={mockStudentProfile.profileImage}
          profile={mockStudentProfile}
          firstName={firstName}
          lastName={lastName}
        />
      </div>
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Academic History Banner */}
        <div className="w-full bg-[#16b3ac] flex items-center py-2 px-6 mb-8">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span className="text-white font-semibold text-lg">Academic History</span>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-4 mb-8 border-b border-muted pb-2">
          {TABS.map(tab => (
            <button
              key={tab.key}
              className={`text-base font-medium px-3 py-1 rounded-lg transition-all
                ${activeTab === tab.key
                  ? "bg-transparent border border-primary text-primary dark:border-white dark:text-white"
                  : "text-muted-foreground hover:text-primary dark:text-white/80 dark:hover:text-white"}
              `}
              style={activeTab === tab.key ? { boxShadow: "0 0 0 2px var(--primary-color, #16b3ac)" } : {}}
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
  const attendanceData = [
    {
      course: "Fundamental of Software Engineering",
      instructor: "Chala Gemeda",
      present: 11,
      percentage: "100%",
    },
    {
      course: "Applied Mathematics I",
      instructor: "Segni Yemaneh",
      present: 17,
      percentage: "100%",
    },
    {
      course: "Communication English",
      instructor: "Jemal Kemale",
      present: 15,
      percentage: "95%",
    },
    {
      course: "General Chemistry",
      instructor: "Mahetebe Chala",
      present: 10,
      percentage: "100%",
    },
    {
      course: "General Physics",
      instructor: "Hundaole Tola",
      present: 10,
      percentage: "100%",
    },
    {
      course: "Discrete Mathematics",
      instructor: "Amanuel Tadesse",
      present: 12,
      percentage: "92%",
    },
    {
      course: "Database Systems",
      instructor: "Selamawit Bekele",
      present: 14,
      percentage: "97%",
    },
  ];
  return (
    <div className="max-w-3xl mx-auto border rounded-xl p-8 mt-8">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="py-4 px-6">Course</th>
            <th className="py-4 px-6">Instructor</th>
            <th className="py-4 px-6">Status</th>
          </tr>
        </thead>
        <tbody>
          {attendanceData.map((row, idx) => (
            <tr key={row.course} className="border-b">
              <td className="py-6 px-6 whitespace-nowrap text-base">{row.course}</td>
              <td className="py-6 px-6 whitespace-nowrap text-base">{row.instructor}</td>
              <td className="py-6 px-6 whitespace-nowrap text-base">
                Present: {row.present}<br />Percentage: {row.percentage}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
