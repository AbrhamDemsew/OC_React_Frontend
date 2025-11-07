"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockAllStudents, mockAllCourses, mockAllStaff } from "@/lib/mock-data"
import { FileText, Download, Users, BookOpen, TrendingUp, Award, Calendar, Mail, ArrowRightCircle, CheckCircle, XCircle } from "lucide-react"

type Dept = "teachers" | "registration" | "finance"
type Priority = "low" | "normal" | "high"
type ReportStatus = "pending" | "under-review" | "approved" | "archived"

type Report = {
  id: string
  title: string
  department: Dept
  type: string
  createdAt: string
  priority: Priority
  status: ReportStatus
  details: string
  audit: { ts: string; action: string; by?: string }[]
}

function makeMockReports(): Report[] {
  const now = Date.now()
  return [
    {
      id: "r1",
      title: "Grade submission discrepancy - CS301",
      department: "teachers",
      type: "Grade Submission",
      createdAt: new Date(now - 1000 * 60 * 60).toISOString(),
      priority: "high",
      status: "pending",
      details: "Multiple grade submissions conflict for CS301 section A.",
      audit: [],
    },
    {
      id: "r2",
      title: "Enrollment capacity alert - MATH101",
      department: "registration",
      type: "Capacity Alert",
      createdAt: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
      priority: "normal",
      status: "under-review",
      details: "Course MATH101 exceeded recommended capacity in semester 1.",
      audit: [{ ts: new Date(now - 1000 * 60 * 60 * 12).toISOString(), action: "Reviewed by Registrar" }],
    },
    {
      id: "r3",
      title: "Budget variance Q3",
      department: "finance",
      type: "Budget Update",
      createdAt: new Date(now - 1000 * 60 * 60 * 24 * 3).toISOString(),
      priority: "high",
      status: "pending",
      details: "Unexpected variance in departmental budget allocations.",
      audit: [],
    },
  ]
}

export default function AdminReportsPage() {
  const router = useRouter()
  const [departmentFilter, setDepartmentFilter] = useState<string | "all">("all")
  const [statusFilter, setStatusFilter] = useState<string | "all">("all")
  const [priorityFilter, setPriorityFilter] = useState<string | "all">("all")
  const [reports, setReports] = useState<Report[]>(() => makeMockReports())

  const stats = useMemo(() => {
    return {
      total: reports.length,
      pending: reports.filter((r) => r.status === "pending").length,
      urgent: reports.filter((r) => r.priority === "high").length,
    }
  }, [reports])

  function colorForDept(d: Dept) {
    switch (d) {
      case "teachers":
        return "bg-blue-500/10 text-blue-600"
      case "registration":
        return "bg-green-500/10 text-green-600"
      case "finance":
        return "bg-rose-500/10 text-rose-600"
      default:
        return "bg-muted"
    }
  }

  function applyAction(id: string, action: "approve" | "reject" | "ack" | "forward") {
    setReports((rs) =>
      rs.map((r) => {
        if (r.id !== id) return r
        const now = new Date().toISOString()
        const entry = { ts: now, action: action === "ack" ? "Acknowledged" : action === "approve" ? "Approved" : action === "reject" ? "Rejected" : "Forwarded" }
        let newStatus: ReportStatus = r.status
        if (action === "approve") newStatus = "approved"
        if (action === "reject") newStatus = "archived"
        if (action === "ack") newStatus = r.status
        if (action === "forward") newStatus = "under-review"
        return { ...r, status: newStatus, audit: [...r.audit, entry] }
      }),
    )
  }

  const filtered = reports.filter((r) => {
    if (departmentFilter !== "all" && r.department !== departmentFilter) return false
    if (statusFilter !== "all" && r.status !== statusFilter) return false
    if (priorityFilter !== "all" && r.priority !== priorityFilter) return false
    return true
  })

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-1">Reports Hub</h1>
          <p className="text-sm text-muted-foreground">Unified inbox for departmental reports — review, act, and track compliance.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <label className="text-sm text-muted-foreground">Department:</label>
                <select value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value as any)} className="input">
                  <option value="all">All</option>
                  <option value="teachers">Teachers</option>
                  <option value="registration">Registration</option>
                  <option value="finance">Finance</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm text-muted-foreground">Status:</label>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)} className="input">
                  <option value="all">All</option>
                  <option value="pending">Pending</option>
                  <option value="under-review">Under Review</option>
                  <option value="approved">Approved</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm text-muted-foreground">Priority:</label>
                <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value as any)} className="input">
                  <option value="all">All</option>
                  <option value="high">High</option>
                  <option value="normal">Normal</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <div className="text-sm text-muted-foreground">Total: {stats.total}</div>
                <Badge variant="secondary">Pending: {stats.pending}</Badge>
                <Badge variant="destructive">Urgent: {stats.urgent}</Badge>
              </div>
            </div>

            {/* Unified Inbox */}
            <div className="space-y-3 mt-4">
              {filtered.map((r) => (
                <div key={r.id} className="border rounded-lg p-4 bg-card flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <div className={`${colorForDept(r.department as Dept)} p-2 rounded`}>
                        {r.department === "teachers" && <Users className="h-5 w-5" />}
                        {r.department === "registration" && <BookOpen className="h-5 w-5" />}
                        {r.department === "finance" && <TrendingUp className="h-5 w-5" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <div className="font-medium">{r.title}</div>
                          <Badge variant={r.priority === "high" ? "destructive" : r.priority === "normal" ? "default" : "secondary"}>{r.priority.toUpperCase()}</Badge>
                          <div className="text-xs text-muted-foreground">{r.type} • {new Date(r.createdAt).toLocaleString()}</div>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">{r.details}</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 md:mt-0 md:ml-4 flex items-center gap-2">
                    <Button size="sm" onClick={() => applyAction(r.id, "ack")}>
                      <CheckCircle className="h-4 w-4 mr-1" /> Acknowledge
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => applyAction(r.id, "forward")}>
                      <ArrowRightCircle className="h-4 w-4 mr-1" /> Forward
                    </Button>
                    <Button size="sm" onClick={() => applyAction(r.id, "approve")}>
                      <Mail className="h-4 w-4 mr-1" /> Approve
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => applyAction(r.id, "reject")}>
                      <XCircle className="h-4 w-4 mr-1" /> Reject
                    </Button>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && <div className="text-sm text-muted-foreground">No reports matching filters.</div>}
            </div>
          </div>

          {/* Right column: Pipeline & Audit */}
          <aside className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Status Pipeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between"><div>Pending</div><div>{reports.filter((r) => r.status === "pending").length}</div></div>
                  <div className="flex items-center justify-between"><div>Under Review</div><div>{reports.filter((r) => r.status === "under-review").length}</div></div>
                  <div className="flex items-center justify-between"><div>Approved</div><div>{reports.filter((r) => r.status === "approved").length}</div></div>
                  <div className="flex items-center justify-between"><div>Archived</div><div>{reports.filter((r) => r.status === "archived").length}</div></div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Actions / Audit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  {reports.flatMap((r) => r.audit.map((a) => ({ id: `${r.id}-${a.ts}`, reportTitle: r.title, ...a }))).slice(-6).reverse().map((a) => (
                    <div key={a.id} className="border rounded p-2">
                      <div className="font-medium">{a.action}</div>
                      <div className="text-xs text-muted-foreground">{a.reportTitle} • {new Date(a.ts).toLocaleString()}</div>
                    </div>
                  ))}
                  {reports.every((r) => r.audit.length === 0) && <div className="text-sm text-muted-foreground">No recent actions</div>}
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  )
}
