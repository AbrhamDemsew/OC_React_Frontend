"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { mockAdminProfile, mockEnrollmentStats, mockAllCourses, mockAllStaff } from "@/lib/mock-data"
import { Loader2, Plus, Users, FileText, BarChart, Megaphone } from "lucide-react"

export default function AdminDashboard() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const checkAuth = () => {
      const user = getCurrentUser()
      if (!user || user.role !== "admin") {
        router.push("/")
      } else {
        setIsAuthenticated(true)
      }
      setIsLoading(false)
    }
    const timer = setTimeout(checkAuth, 50)
    return () => clearTimeout(timer)
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!isAuthenticated) return null

  // Mocked metrics (replace with real aggregation calls later)
  const totalCourses = mockAllCourses.length
  const totalStaff = mockAllStaff.length
  const pendingReports = 8
  const unreadAnnouncements = 3

  const activity = [
    { id: 1, text: "Course 'CS401' created", time: "2m ago", actor: "Dr. Chaltu" },
    { id: 2, text: "Staff 'Tigist Alemayehu' added", time: "1h ago", actor: "Admin" },
    { id: 3, text: "Report submitted: Finance Dept.", time: "3h ago", actor: "Fikadu" },
    { id: 4, text: "Announcement scheduled", time: "1 day ago", actor: "Registrar" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-1">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground">Overview — manage courses, staff, reports and announcements</p>
        </div>

        {/* Top Row - Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard title="Total Courses" value={`${totalCourses} Courses`} delta="↗ +2 this month" />
          <MetricCard title="Active Staff" value={`${totalStaff} Staff`} actionText="→ View All" onAction={() => (window.location.href = "/admin/staff")} />
          <MetricCard title="Pending Reports" value={`${pendingReports} Reports`} warningCount={3} />
          <MetricCard title="Unread Announcements" value={`${unreadAnnouncements} Announcements`} actionText="📢 Create New" onAction={() => (window.location.href = "/admin/announcements")} />
        </div>

        {/* Middle Row - Activity + Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-6">
          <div className="lg:col-span-3 bg-card border rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-3">Recent System Activity</h2>
            <div className="space-y-3">
              {activity.map((a) => (
                <ActivityItem key={a.id} text={a.text} time={a.time} actor={a.actor} />
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3">
              <label className="text-sm text-muted-foreground">Filter:</label>
              <select className="input px-2 py-1 rounded-md border">
                <option>All</option>
                <option>Courses</option>
                <option>Staff</option>
                <option>Reports</option>
                <option>Announcements</option>
              </select>
              <button className="ml-auto btn" onClick={() => window.location.reload()}>Refresh</button>
            </div>
          </div>

          <div className="lg:col-span-2 bg-card border rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-3">Quick Actions</h2>
            <div className="grid grid-cols-1 gap-3">
              <button className="flex items-center gap-3 px-4 py-3 rounded-md bg-primary text-primary-foreground hover:opacity-95" onClick={() => (window.location.href = "/admin/courses")}> <Plus className="h-5 w-5"/> Add New Course</button>
              <button className="flex items-center gap-3 px-4 py-3 rounded-md border hover:bg-muted" onClick={() => (window.location.href = "/admin/staff")}> <Users className="h-5 w-5"/> Register Staff Member</button>
              <button className="flex items-center gap-3 px-4 py-3 rounded-md border hover:bg-muted" onClick={() => (window.location.href = "/admin/announcements")}> <Megaphone className="h-5 w-5"/> Create Announcement</button>
              <button className="flex items-center gap-3 px-4 py-3 rounded-md border hover:bg-muted" onClick={() => (window.location.href = "/admin/reports")}> <BarChart className="h-5 w-5"/> View Reports Hub</button>
            </div>
          </div>
        </div>

        {/* Bottom Row - Department Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <DeptCard title="Course Management" lines={["Health: Excellent", "• 5 New this month", "• 92% Capacity"]} />
          <DeptCard title="Staff Management" lines={["Health: Good", "• 2 Vacancies", "• All roles filled"]} />
          <DeptCard title="Reports Status" lines={["Health: Attention", "• 3 Finance pending", "• 1 Registration due"]} />
          <DeptCard title="Announcements" lines={["Last: 2 days ago", "• 95% Read rate", "• Create New"]} />
        </div>
      </main>
    </div>
  )
}

function MetricCard({ title, value, delta, warningCount, actionText, onAction }: { title: string; value: string; delta?: string; warningCount?: number; actionText?: string; onAction?: () => void }) {
  return (
    <div className="bg-card border rounded-lg p-4 flex flex-col justify-between">
      <div>
        <div className="text-sm text-muted-foreground">{title}</div>
        <div className="text-2xl font-bold mt-1">{value}</div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        {delta && <div className="text-sm text-success">{delta}</div>}
        {warningCount != null && <div className="text-sm text-amber-600">⚠ {warningCount} Urgent</div>}
        {actionText && <button className="text-sm text-primary underline" onClick={onAction}>{actionText}</button>}
      </div>
    </div>
  )
}

function ActivityItem({ text, time, actor }: { text: string; time: string; actor: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-sm font-medium">{actor?.[0]}</div>
      <div className="flex-1">
        <div className="text-sm">{text}</div>
        <div className="text-xs text-muted-foreground mt-1">{time} • {actor}</div>
      </div>
    </div>
  )
}

function DeptCard({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="bg-card border rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-muted-foreground">Status</div>
      </div>
      <ul className="text-sm space-y-1">
        {lines.map((l, i) => (
          <li key={i} className="text-muted-foreground">{l}</li>
        ))}
      </ul>
    </div>
  )
}
