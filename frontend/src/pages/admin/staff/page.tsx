"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { mockAllStaff, mockAllCourses } from "@/lib/mock-data"
import { Search, Plus, Edit, Mail, BookOpen, UserX, RefreshCw } from "lucide-react"

type LocalStaff = (typeof mockAllStaff)[0] & {
  workload: number
  availability?: string[]
  assignedCourses?: string[]
}

export default function AdminStaffPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<string | null>(null)
  const [staffList, setStaffList] = useState<LocalStaff[]>(() =>
    mockAllStaff.map((s, i) => ({
      ...s,
      workload: 40 + (i * 13) % 60, // deterministic mock workload 40-99
      availability: [],
      assignedCourses: [] as string[],
    })),
  )
  const [showAddModal, setShowAddModal] = useState(false)
  const [newStaff, setNewStaff] = useState({ name: "", employeeId: "", email: "", department: "", title: "", status: "active", workload: 40 })

  const departments = useMemo(() => Array.from(new Set(staffList.map((s) => s.department))), [staffList])

  function filtered() {
    return staffList.filter((staff) => {
      const q = searchQuery.trim().toLowerCase()
      if (q) {
        const matches = [staff.name, staff.employeeId, staff.email, staff.department, staff.title].some((t) => t.toLowerCase().includes(q))
        if (!matches) return false
      }
      if (departmentFilter && staff.department !== departmentFilter) return false
      if (statusFilter && staff.status !== statusFilter) return false
      return true
    })
  }

  function reassignStaff(id: string) {
    const newDept = window.prompt("Enter new department for staff (e.g., Computer Science):")
    if (!newDept) return
    setStaffList((s) => s.map((x) => (x.id === id ? { ...x, department: newDept } : x)))
  }

  function autoBalanceWorkload() {
    // naive balancer: cap workloads > 90 to 85 and distribute small amounts to others
    setStaffList((s) => {
      const high = s.filter((x) => x.workload > 90)
      if (high.length === 0) return s
      return s.map((x) => ({ ...x, workload: x.workload > 90 ? 85 : x.workload + Math.floor((90 - x.workload) / 10) }))
    })
  }

  function assignCourseToStaff(staffId: string) {
    const courseCode = window.prompt("Enter course code to assign (e.g., CS301):")
    if (!courseCode) return
    setStaffList((s) => s.map((x) => (x.id === staffId ? { ...x, assignedCourses: [...(x.assignedCourses || []), courseCode] } : x)))
  }

  const list = filtered()

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-1">Staff Management</h1>
            <p className="text-sm text-muted-foreground">Manage academic staff, workload distribution, and course assignments</p>
          </div>
          <div className="flex items-center gap-3">
            <Input placeholder="Search staff..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="max-w-xs" />
            <Button onClick={() => setShowAddModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add New Staff
            </Button>
            <Button variant="outline" onClick={() => { setStaffList(mockAllStaff.map((s, i) => ({ ...s, workload: 40 + (i * 13) % 60, availability: [], assignedCourses: [] }))) }}>
              <RefreshCw className="h-4 w-4 mr-2" /> Reset
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <label className="text-sm text-muted-foreground">Department:</label>
              <select value={departmentFilter ?? ""} onChange={(e) => setDepartmentFilter(e.target.value || null)} className="input">
                <option value="">All</option>
                {departments.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>

              <label className="text-sm text-muted-foreground ml-4">Status:</label>
              <select value={statusFilter ?? ""} onChange={(e) => setStatusFilter(e.target.value || null)} className="input">
                <option value="">All</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>

              <div className="ml-auto flex items-center gap-2">
                <Button size="sm" onClick={autoBalanceWorkload}>Auto-Balance Workload</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {list.map((staff) => (
                <Card key={staff.id} className="p-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={staff.profileImage || "/placeholder.svg"} alt={staff.name} />
                      <AvatarFallback>{staff.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className="font-semibold">{staff.name}</div>
                        <Badge variant="outline">{staff.employeeId}</Badge>
                        <Badge variant={staff.status === "active" ? "default" : "secondary"}>{staff.status}</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">{staff.title} • {staff.department}</div>

                      <div className="mt-3">
                        <WorkloadBar value={staff.workload} />
                        <div className="text-xs text-muted-foreground mt-1">Assigned: {(staff.assignedCourses || []).join(", ") || "—"}</div>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Button size="sm" variant="ghost" onClick={() => reassignStaff(staff.id)}><Edit className="h-4 w-4 mr-1"/>Reassign</Button>
                        <Button size="sm" variant="ghost" onClick={() => assignCourseToStaff(staff.id)}><BookOpen className="h-4 w-4 mr-1"/>Assign Course</Button>
                        <Button size="sm" variant="ghost" onClick={() => alert(JSON.stringify(staff, null, 2))}>Profile</Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <aside className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Department Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {departments.map((d) => {
                    const deptStaff = staffList.filter((s) => s.department === d)
                    const avg = Math.round(deptStaff.reduce((a, b) => a + b.workload, 0) / Math.max(1, deptStaff.length))
                    return (
                      <div key={d} className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{d}</div>
                      {showAddModal && (
                        <div className="fixed inset-0 z-60 flex items-center justify-center">
                          <div className="absolute inset-0 bg-black/50" onClick={() => setShowAddModal(false)} />
                          <div className="relative z-10 w-full max-w-2xl p-6 bg-card border rounded-lg">
                            <h3 className="text-lg font-semibold mb-3">Add New Staff Member</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <Input placeholder="Full name" value={newStaff.name} onChange={(e) => setNewStaff((s) => ({ ...s, name: e.target.value }))} />
                              <Input placeholder="Employee ID" value={newStaff.employeeId} onChange={(e) => setNewStaff((s) => ({ ...s, employeeId: e.target.value }))} />
                              <Input placeholder="Email" value={newStaff.email} onChange={(e) => setNewStaff((s) => ({ ...s, email: e.target.value }))} />
                              <Input placeholder="Department" value={newStaff.department} onChange={(e) => setNewStaff((s) => ({ ...s, department: e.target.value }))} />
                              <Input placeholder="Title" value={newStaff.title} onChange={(e) => setNewStaff((s) => ({ ...s, title: e.target.value }))} />
                              <Input placeholder="Status (active/inactive)" value={newStaff.status} onChange={(e) => setNewStaff((s) => ({ ...s, status: e.target.value }))} />
                              <Input placeholder="Workload %" type="number" value={String(newStaff.workload)} onChange={(e) => setNewStaff((s) => ({ ...s, workload: Number(e.target.value) }))} />
                            </div>
                            <div className="mt-4 flex justify-end gap-2">
                              <Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
                              <Button onClick={() => {
                                // simple validation
                                if (!newStaff.name || !newStaff.employeeId) {
                                  alert("Please enter at least name and employee ID")
                                  return
                                }
                                const id = `s-${Date.now()}`
                                const item: LocalStaff = {
                                  id,
                                  employeeId: newStaff.employeeId,
                                  name: newStaff.name,
                                  email: newStaff.email || "",
                                  department: newStaff.department || "Unassigned",
                                  title: newStaff.title || "Instructor",
                                  status: (newStaff.status as any) || "active",
                                  profileImage: "/placeholder.svg",
                                  workload: newStaff.workload || 40,
                                  availability: [],
                                  assignedCourses: [],
                                }
                                setStaffList((s) => [item, ...s])
                                setShowAddModal(false)
                                setNewStaff({ name: "", employeeId: "", email: "", department: "", title: "", status: "active", workload: 40 })
                              }}>Create</Button>
                            </div>
                          </div>
                        </div>
                      )}
                          <div className="text-xs text-muted-foreground">{deptStaff.length} staff</div>
                        </div>
                        <div className="text-sm">Avg: {avg}%</div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2">
                  <Button onClick={() => router.push('/admin/staff/assign-bulk')}>Bulk Assign</Button>
                  <Button variant="outline" onClick={() => alert('Generate workload report (mock)')}>Generate Workload Report</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Assignments Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground max-h-56 overflow-y-auto">
                  {mockAllCourses.slice(0, 10).map((c) => (
                    <div key={c.id} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <div className="font-medium">{c.code} — {c.name}</div>
                        <div className="text-xs">Credits: {c.credits}</div>
                      </div>
                      <Button size="sm" variant="ghost" onClick={() => alert('Drag-and-drop assignment placeholder')}>Assign</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  )
}

function WorkloadBar({ value }: { value: number }) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)))
  const color = clamped > 90 ? "bg-rose-500" : clamped > 70 ? "bg-amber-500" : "bg-emerald-500"
  return (
    <div>
      <div className="w-full bg-muted h-3 rounded overflow-hidden">
        <div className={`${color} h-3 rounded`} style={{ width: `${clamped}%` }} />
      </div>
      <div className="text-xs text-muted-foreground mt-1">Workload: {clamped}% {clamped > 90 && <span className="text-rose-600">• Overloaded</span>}</div>
    </div>
  )
}
