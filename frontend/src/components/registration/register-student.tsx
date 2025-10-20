
"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Search, AlertCircle, CheckCircle2, User, Building2, Loader2 } from "lucide-react"
import { dataStore } from "@/lib/data-store"
import type { Student } from "@/lib/types"

const DEPARTMENTS = [
  "Information Technology",
  "Data base Administration",
  "Building Electrical Installation",
  "Marketing & sales management",
  "Pharmacy",
  "Accounting & Finance",
  "Management",
]

type RegistrationStatus = "none" | "pending" | "finance" | "paid" | "approved"

export default function RegisterStudent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [departmentFilter, setDepartmentFilter] = useState("")
  const [students, setStudents] = useState<Student[]>([])
  const [status, setStatus] = useState<RegistrationStatus>("none")
  const [message, setMessage] = useState<{ type: "success" | "error" | "info"; text: string } | null>(null)
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  // Simulate fetching students by department
  const handleDepartmentFilter = (dept: string) => {
    setDepartmentFilter(dept)
    setSearchQuery("")
    setSelectedStudent(null)
    setLoading(true)
    setTimeout(() => {
      setStudents(dataStore.getStudents().filter((s) => s.program === dept))
      setLoading(false)
    }, 500)
  }

  // Search by student ID
  const handleSearch = () => {
    setDepartmentFilter("")
    setLoading(true)
    setTimeout(() => {
      const student = dataStore.getStudentByStudentId(searchQuery)
      setSelectedStudent(student || null)
      setStudents([])
      setLoading(false)
      setStatus("none")
      setMessage(
        student ? null : { type: "error", text: "Student not found. Please check the Student ID." },
      )
    }, 500)
  }

  // Registration workflow actions
  const handlePending = () => {
    setStatus("pending")
    setMessage({ type: "info", text: "Registration pending. Notice sent to finance office." })
  }
  const handleFinance = () => {
    setStatus("paid")
    setMessage({ type: "success", text: "Payment confirmed by finance office." })
  }
  const handleApprove = () => {
    setStatus("approved")
    setMessage({ type: "success", text: "Registration approved for the semester." })
  }

  // UI for status timeline
  const statusSteps: { label: string; value: RegistrationStatus }[] = [
    { label: "Pending", value: "pending" },
    { label: "Finance", value: "paid" },
    { label: "Approved", value: "approved" },
  ]

  return (
  <div className="space-y-10 max-w-4xl mx-auto px-4 md:px-0 md:ml-0">
    <div>
      <h2 className="text-2xl font-semibold text-foreground mb-2">Semester Registration (Existing Student)</h2>
      <p className="text-muted-foreground">Search by Student ID or browse by department to begin registration.</p>
    </div>

    {/* Search and Department Filter */}
    <Card className="shadow-xl border-2 border-border">
      <CardHeader>
        <CardTitle className="text-2xl">Find Student</CardTitle>
        <CardDescription className="text-base">Search by Student ID or select a department to browse students.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col md:flex-row gap-4 mb-6">
      <div className="flex-1 flex gap-2">
        <Input
          id="studentId"
          placeholder="Enter Student ID (e.g., 2024-00001)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="h-12 text-lg"
        />
        <Button onClick={handleSearch} className="gap-2 h-12 px-6 text-lg" disabled={loading}>
          <Search className="h-5 w-5" />
          Search
        </Button>
      </div>
      <div className="flex-1">
        <Label htmlFor="department" className="block mb-1 text-base">Or select department</Label>
        <select
          id="department"
          className="w-full h-12 rounded-md border px-3 text-lg bg-background"
          value={departmentFilter}
          onChange={e => handleDepartmentFilter(e.target.value)}
        >
          <option value="">-- Select Department --</option>
          {DEPARTMENTS.map((dept) => (
        <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>
        </div>
        {loading && <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="animate-spin h-4 w-4" /> Loading...</div>}
        {/* Student list by department */}
        {students.length > 0 && (
      <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-6">
        {students.map((student) => (
          <Card
        key={student.id}
        className="cursor-pointer hover:border-primary border-2 border-border"
        onClick={() => {
          setSelectedStudent(student)
          setStatus("none")
          setMessage(null)
        }}
          >
        <CardContent className="py-5 flex items-center gap-4">
          <User className="h-8 w-8 text-primary" />
          <div>
            <div className="font-semibold text-lg">{student.firstName} {student.lastName}</div>
            <div className="text-sm text-muted-foreground">ID: {student.studentId}</div>
            <div className="text-sm text-muted-foreground">{student.program}</div>
          </div>
        </CardContent>
          </Card>
        ))}
      </div>
        )}
        {/* Student details after search/select */}
        {selectedStudent && (
          <div className="mt-8 flex justify-end">
            <div className="p-8 rounded-xl border-2 border-border bg-card w-full max-w-2xl relative transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="font-bold text-2xl text-foreground">
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </p>
                  <p className="text-base text-muted-foreground">ID: {selectedStudent.studentId}</p>
                  <p className="text-base text-muted-foreground">{selectedStudent.program} - Year {selectedStudent.yearLevel}</p>
                </div>
                <Badge
                  className={`text-base px-4 py-2 ${
                    status === 'pending' ? 'bg-yellow-400 text-black' :
                    status === 'paid' || status === 'approved' ? 'bg-green-500 text-white' :
                    'bg-secondary text-secondary-foreground'
                  }`}
                >
                  {status === 'pending' ? 'Pending' : status === 'paid' ? 'Finance Approved' : status === 'approved' ? 'Approved' : selectedStudent.status}
                </Badge>
              </div>
              {/* Confirmation message beside student box */}
              {status === 'pending' && (
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded shadow">
                  <AlertCircle className="h-5 w-5" />
                  Waiting for finance approval...
                </div>
              )}
              {status === 'paid' && (
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded shadow">
                  <CheckCircle2 className="h-5 w-5" />
                  Payment confirmed by finance office.
                </div>
              )}
              {status === 'approved' && (
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded shadow">
                  <CheckCircle2 className="h-5 w-5" />
                  Registration approved!
                </div>
              )}
              {/* Previous Year/Semester */}
              <div className="mb-4">
                <Label className="block mb-1 text-base">Previous Registration</Label>
                <div className="flex gap-6 text-lg">
                  <span className="text-muted-foreground">Year: <span className="font-semibold">{selectedStudent.yearLevel}</span></span>
                  <span className="text-muted-foreground">Semester: <span className="font-semibold">{selectedStudent.semester || 1}</span></span>
                </div>
              </div>
              {/* Year and Semester selection */}
              <div className="flex flex-wrap gap-8 mb-6">
                <div>
                  <Label className="block mb-2 text-base">Year</Label>
                  <div className="flex gap-4">
                    {[1,2,3,4].map((year) => (
                      <label key={year} className="flex items-center gap-2 text-lg">
                        <input
                          type="checkbox"
                          checked={selectedYear === year}
                          onChange={() => setSelectedYear(year)}
                          className="accent-primary w-5 h-5"
                        />
                        Year {year}
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="block mb-2 text-base">Semester</Label>
                  <div className="flex gap-4">
                    {[1,2].map((sem) => (
                      <label key={sem} className="flex items-center gap-2 text-lg">
                        <input
                          type="checkbox"
                          checked={selectedSemester === sem}
                          onChange={() => setSelectedSemester(sem)}
                          className="accent-primary w-5 h-5"
                        />
                        Semester {sem}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              {/* Registration status timeline */}
              <div className="flex items-center gap-6 mt-4">
                {statusSteps.map((step, idx) => (
                  <div key={step.value} className="flex items-center gap-1">
                    <div
                      className={`rounded-full w-8 h-8 flex items-center justify-center text-base font-bold border-2 ${
                        (status === step.value || statusSteps.findIndex(s => s.value === status) > idx)
                          ? (step.value === 'pending' ? 'bg-yellow-400 text-black border-yellow-400' : 'bg-green-500 text-white border-green-500')
                          : 'bg-muted text-muted-foreground border-border'
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <span className="text-base">{step.label}</span>
                    {idx < statusSteps.length - 1 && <span className="w-12 h-1 bg-border mx-1" />}
                  </div>
                ))}
              </div>
              {/* Action buttons for workflow */}
              <div className="flex gap-4 mt-8">
                {status === "none" && (
                  <Button onClick={handlePending} variant="default" className="text-lg px-8 py-3">Set Pending & Notify Finance</Button>
                )}
                {status === "pending" && (
                  <Button onClick={handleFinance} variant="secondary" className="text-lg px-8 py-3">Mark as Paid by Finance</Button>
                )}
                {status === "paid" && (
                  <Button onClick={handleApprove} variant="success" className="text-lg px-8 py-3">Approve Registration</Button>
                )}
                {status === "approved" && (
                  <Badge variant="success" className="text-lg px-8 py-3">Registration Complete</Badge>
                )}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>

    {/* Messages */}
    {message && status !== 'approved' && (
      <Alert variant={message.type === "error" ? "destructive" : message.type === 'info' ? 'warning' : "default"}>
        {message.type === "success" ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
        <AlertDescription>{message.text}</AlertDescription>
      </Alert>
    )}
    {status === 'approved' && (
      <div className="fixed bottom-8 right-8 z-50">
        <div className="bg-green-500 text-white px-8 py-4 rounded-lg text-xl font-semibold flex items-center gap-3 shadow-lg">
          <CheckCircle2 className="h-6 w-6" />
          Registration successfully completed!
        </div>
      </div>
    )}
      </div>
  )
}
