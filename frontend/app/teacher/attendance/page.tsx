"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { mockTeacherProfile, mockTeacherCourses, mockCourseStudents } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { Download, Calendar, Users } from "lucide-react"

function formatDate(d: Date) {
  return format(d, "yyyy-MM-dd")
}

export default function AttendancePage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<string>(formatDate(new Date()))

  // attendance state shape: { [date]: { [courseId]: { [studentId]: 'present'|'absent' } } }
  const [attendanceMap, setAttendanceMap] = useState<Record<string, Record<string, Record<string, string>>>>({})
  const [historyStudentId, setHistoryStudentId] = useState<string | null>(null)
  const [historyStudentName, setHistoryStudentName] = useState<string | null>(null)
  const [submittedMap, setSubmittedMap] = useState<Record<string, boolean>>({})
  const [editingMap, setEditingMap] = useState<Record<string, boolean>>({})

  useEffect(() => {
    setMounted(true)
    const user = getCurrentUser()
    if (!user || user.role !== "teacher") {
      router.push("/")
      return
    }
    // default to first course
    setSelectedCourseId(mockTeacherCourses[0]?.id || null)
  }, [router])

  const courses = mockTeacherCourses

  const students = useMemo(() => {
    if (!selectedCourseId) return []
    return mockCourseStudents[selectedCourseId] || []
  }, [selectedCourseId])

  const todaysAttendance = attendanceMap[selectedDate]?.[selectedCourseId || ""] || {}

  const presentCount = Object.values(todaysAttendance).filter((s) => s === "present").length
  const absentCount = Object.values(todaysAttendance).filter((s) => s === "absent").length
  const totalStudents = students.length

  const toggleStudent = (studentId: string) => {
    const key = `${selectedDate}|${selectedCourseId}`
    const locked = submittedMap[key] && !editingMap[key]
    if (locked) return

    setAttendanceMap((prev) => {
      const dateObj = { ...(prev[selectedDate] || {}) }
      const courseObj = { ...(dateObj[selectedCourseId || ""] || {}) }
      const current = courseObj[studentId]
      courseObj[studentId] = current === "present" ? "absent" : "present"
      dateObj[selectedCourseId || ""] = courseObj
      return { ...prev, [selectedDate]: dateObj }
    })
  }

  const markAll = (status: "present" | "absent") => {
    const key = `${selectedDate}|${selectedCourseId}`
    const locked = submittedMap[key] && !editingMap[key]
    if (locked) return

    setAttendanceMap((prev) => {
      const dateObj = { ...(prev[selectedDate] || {}) }
      const courseObj: Record<string, string> = {}
      students.forEach((s) => (courseObj[s.id] = status))
      dateObj[selectedCourseId || ""] = courseObj
      return { ...prev, [selectedDate]: dateObj }
    })
  }

  const exportCSV = () => {
    if (!selectedCourseId) return
    const rows = [["Student ID", "Name", "Status", "Date", "Course"]]
    students.forEach((s) => {
      const status = (attendanceMap[selectedDate]?.[selectedCourseId]?.[s.id]) || "absent"
      rows.push([s.studentId, s.name, status, selectedDate, courses.find((c) => c.id === selectedCourseId)?.name || ""])
    })
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `attendance-${selectedCourseId}-${selectedDate}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const submitAttendance = async () => {
    if (!selectedCourseId) return
    const payload = {
      courseId: selectedCourseId,
      date: selectedDate,
      attendance: attendanceMap[selectedDate]?.[selectedCourseId] || {},
    }
    try {
      // For now we only log the payload locally. Backend will be handled separately (Express).
      // This replicates a submit action without making network requests.
      // eslint-disable-next-line no-console
      console.log('[attendance] Submitted payload:', payload)
      const key = `${selectedDate}|${selectedCourseId}`
      setSubmittedMap((s) => ({ ...s, [key]: true }))
      setEditingMap((e) => ({ ...e, [key]: false }))
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Error handling attendance submit', err)
    }
  }

  const startEditing = () => {
    if (!selectedCourseId) return
    const key = `${selectedDate}|${selectedCourseId}`
    setEditingMap((e) => ({ ...e, [key]: true }))
  }

  const openHistory = (studentId: string, name: string) => {
    setHistoryStudentId(studentId)
    setHistoryStudentName(name)
  }

  const closeHistory = () => {
    setHistoryStudentId(null)
    setHistoryStudentName(null)
  }

  const exportStudentHistory = (studentId: string) => {
    if (!selectedCourseId) return
    const rows = [["Date", "Course", "Status"]]
    const dates = Object.keys(attendanceMap).sort()
    dates.forEach((d) => {
      const status = attendanceMap[d]?.[selectedCourseId]?.[studentId] || "none"
      rows.push([d, courses.find((c) => c.id === selectedCourseId)?.name || "", status])
    })
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `attendance-history-${studentId}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Attendance Tracker</h1>
            <p className="text-muted-foreground">Quickly record attendance for your classes</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-56">
              <Select onValueChange={(v) => setSelectedCourseId(v)} value={selectedCourseId || undefined}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.code} — {c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <Input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
            </div>

            <Button variant="outline" onClick={exportCSV}>
              <Download className="mr-2" /> Export
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Class Attendance</CardTitle>
                <CardDescription>
                  {courses.find((c) => c.id === selectedCourseId)?.name} — {courses.find((c) => c.id === selectedCourseId)?.schedule}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <Badge variant="outline">Total: {totalStudents}</Badge>
                    <Badge className="bg-green-600 text-white">Present: {presentCount}</Badge>
                    <Badge className="bg-red-600 text-white">Absent: {absentCount}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button onClick={() => markAll("present")} variant="ghost">Mark All Present</Button>
                    <Button onClick={() => markAll("absent")} variant="ghost">Mark All Absent</Button>
                  </div>
                </div>

                <div className="space-y-2">
                  {students.map((s) => {
                    const status = attendanceMap[selectedDate]?.[selectedCourseId || ""]?.[s.id] || "absent"
                    return (
                      <div key={s.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={s.profileImage} alt={s.name} />
                            <AvatarFallback>{s.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold">{s.name}</span>
                              <Badge variant="outline">{s.studentId}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{s.department}</p>
                          </div>
                        </div>

                          <div className="flex items-center gap-2">
                          {(() => {
                            const key = `${selectedDate}|${selectedCourseId}`
                            const locked = submittedMap[key] && !editingMap[key]
                            return (
                              <>
                                <button
                                  onClick={() => toggleStudent(s.id)}
                                  disabled={locked}
                                  className={`px-3 py-1 rounded-md text-white ${status === "present" ? "bg-green-600" : "bg-gray-400"} ${locked ? "opacity-60 cursor-not-allowed" : ""}`}
                                >
                                  Present
                                </button>
                                <button
                                  onClick={() => toggleStudent(s.id)}
                                  disabled={locked}
                                  className={`px-3 py-1 rounded-md text-white ${status === "absent" ? "bg-red-600" : "bg-gray-400"} ${locked ? "opacity-60 cursor-not-allowed" : ""}`}
                                >
                                  Absent
                                </button>
                                {submittedMap[`${selectedDate}|${selectedCourseId}`] ? (
                                  <button onClick={startEditing} className="px-3 py-1 rounded-md border text-sm">Edit</button>
                                ) : (
                                  <button onClick={() => openHistory(s.id, s.name)} className="px-3 py-1 rounded-md border text-sm">History</button>
                                )}
                              </>
                            )
                          })()}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Attendance Summary</CardTitle>
                <CardDescription>Quick overview and history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <p className="text-sm">Course: {courses.find((c) => c.id === selectedCourseId)?.code}</p>
                  <p className="text-sm">Date: {selectedDate}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span>Present</span>
                    <strong>{presentCount}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Absent</span>
                    <strong>{absentCount}</strong>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <Button variant="outline">View Calendar</Button>
                  <Button onClick={submitAttendance} className="ml-auto">Submit Attendance</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      {/* Student history modal */}
      {historyStudentId && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/40">
          <div className="bg-background w-11/12 max-w-2xl p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Attendance History — {historyStudentName}</h3>
              <div className="flex items-center gap-2">
                <Button onClick={() => exportStudentHistory(historyStudentId)} variant="outline"><Download className="mr-2" />Export</Button>
                <Button onClick={closeHistory}>Close</Button>
              </div>
            </div>

            <div className="max-h-96 overflow-auto">
              <table className="w-full table-fixed">
                <thead>
                  <tr className="text-left">
                    <th className="py-2">Date</th>
                    <th className="py-2">Course</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(attendanceMap).length === 0 && (
                    <tr>
                      <td colSpan={3} className="py-4 text-center text-muted-foreground">No attendance records</td>
                    </tr>
                  )}
                  {Object.keys(attendanceMap).sort().map((date) => {
                    const status = attendanceMap[date]?.[selectedCourseId || ""]?.[historyStudentId!] || "none"
                    return (
                      <tr key={date} className="border-t">
                        <td className="py-2">{date}</td>
                        <td className="py-2">{courses.find((c) => c.id === selectedCourseId)?.name || "-"}</td>
                        <td className="py-2">{status === "present" ? <span className="text-green-600">Present</span> : status === "absent" ? <span className="text-red-600">Absent</span> : <span className="text-muted-foreground">No data</span>}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
