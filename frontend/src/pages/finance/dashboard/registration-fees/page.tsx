"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/finance/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/finance/ui/button"
import { Input } from "@/components/finance/ui/input"
import { Label } from "@/components/finance/ui/label"
import { Badge } from "@/components/finance/ui/badge"
// using native select/checkbox here to avoid runtime bundler issues
import { Search, Printer, DollarSign, UserPlus, AlertCircle } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/finance/ui/table"
import { dataStore } from "@/lib/data-store"
import type { Student, Payment } from "@/lib/types"

function RegistrationFeesContent() {
  const [searchQuery, setSearchQuery] = useState("")

  // Form state for registration payment
  const [isNewStudent, setIsNewStudent] = useState(true)
  const [studentId, setStudentId] = useState("")
  const [studentName, setStudentName] = useState("")

  const [programType, setProgramType] = useState<"" | "degree" | "tvet">("")
  const [degreeProgram, setDegreeProgram] = useState("")
  const tvetList = [
    "Building Electrical Instalation II-IV",
    "Database Administration I-IV",
    "Information Technology I-IV",
    "Marketing&Sales II - IV",
    "Pharmacy III-IV",
  ]
  const [tvetPrograms, setTvetPrograms] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    tvetList.forEach((p) => (initial[p] = false))
    return initial
  })

  const [registrationMonth, setRegistrationMonth] = useState("") // YYYY-MM from input[type=month]

  const [amount, setAmount] = useState(5000)
  const [paymentMethod, setPaymentMethod] = useState("")

  // Semester registration state
  const [srProgramType, setSrProgramType] = useState<"" | "degree" | "tvet">("")
  const [srDegreeProgram, setSrDegreeProgram] = useState("")
  const [srTvetPrograms, setSrTvetPrograms] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    tvetList.forEach((p) => (initial[p] = false))
    return initial
  })
  const [srYearLevel, setSrYearLevel] = useState<string>("1")
  const [srSemester, setSrSemester] = useState<string>("1")

  const unpaidStudents = [
    { id: "STU001", name: "John Doe", program: "Computer Science", amount: 5000, dueDate: "2024-01-15" },
    { id: "STU002", name: "Jane Smith", program: "Business Admin", amount: 5000, dueDate: "2024-01-15" },
    { id: "STU003", name: "Mike Johnson", program: "Engineering", amount: 5000, dueDate: "2024-01-15" },
  ]

  // Pending registrations loaded from data store
  const [pendingStudents, setPendingStudents] = useState([] as Student[])
  const [amounts, setAmounts] = useState({} as Record<string, number>)

  useEffect(() => {
    const loadPending = () => {
      const list = dataStore.getStudents().filter((s) => s.registrationState === "pending")
      setPendingStudents(list)
      // initialize amounts for each pending student from existing payment or default
      const amts: Record<string, number> = {}
      list.forEach((s) => {
        const p = dataStore.getPaymentsByStudentId(s.id).find((pp) => pp.paymentType === "registration")
        amts[s.id] = p ? p.amount : 100
      })
      setAmounts(amts)
    }

    loadPending()
    // no subscribe in mock datastore; if you add eventing, call loadPending on updates
  }, [])

  const recordPaymentForStudent = (student: Student) => {
    const amt = amounts[student.id] ?? 100
    const existing = dataStore.getPaymentsByStudentId(student.id).find((p) => p.paymentType === "registration")

    if (existing) {
      dataStore.updatePayment(existing.id, { amount: amt, status: "verified", paymentDate: new Date().toISOString() })
      dataStore.approvePayment(existing.id, "finance-user")
    } else {
      const payment: Payment = {
        id: `pay-${Date.now()}`,
        studentId: student.id,
        amount: amt,
        paymentType: "registration",
        paymentDate: new Date().toISOString(),
        status: "verified",
        referenceNumber: `REG-${student.studentId}`,
      }
      dataStore.createPayment(payment)
      dataStore.approvePayment(payment.id, "finance-user")
    }

    // refresh pending list
    const list = dataStore.getStudents().filter((s) => s.registrationState === "pending")
    setPendingStudents(list)
    alert(`Payment recorded and registration approved for ${student.firstName} ${student.lastName}`)
  }
  

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Registration Fees</h1>
        <p className="text-muted-foreground">Record and track one-time registration payments for new students</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Collected</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,000</div>
            <p className="text-xs text-muted-foreground">9 students paid</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
            <AlertCircle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Students haven't paid</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Students</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">This semester</p>
          </CardContent>
        </Card>
      </div>

      {/* Record Payment Form */}
      <Card>
        <CardHeader>
          <CardTitle>Record Registration Payment</CardTitle>
          <CardDescription>Enter student details to record a new registration fee payment</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              const selectedTvet = Object.keys(tvetPrograms).filter((k) => tvetPrograms[k])
              const selectedSrTvet = Object.keys(srTvetPrograms).filter((k) => srTvetPrograms[k])
              const payload = {
                isNewStudent,
                studentId: isNewStudent ? null : studentId,
                studentName,
                programType,
                degreeProgram: programType === "degree" ? degreeProgram : null,
                tvetPrograms: programType === "tvet" ? selectedTvet : null,
                registrationMonth,
                amount,
                paymentMethod,
                semesterRegistration: {
                  programType: srProgramType,
                  degreeProgram: srProgramType === "degree" ? srDegreeProgram : null,
                  tvetPrograms: srProgramType === "tvet" ? selectedSrTvet : null,
                  yearLevel: srYearLevel,
                  semester: srSemester,
                },
              }
              // TODO: replace with real submit call
              // For now just log to console so finance admins can inspect
              // In future we would call an API route to persist the payment and generate a receipt
              // and then optionally print it.
              // eslint-disable-next-line no-console
              console.log("Record Registration Payment:", payload)
              alert("Payment recorded (mock). Check console for payload.")
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <input
                    id="isNewStudent"
                    type="checkbox"
                    checked={isNewStudent}
                    onChange={(e) => setIsNewStudent(e.target.checked)}
                  />
                  <Label htmlFor="isNewStudent" className="m-0">
                    New student (no Student ID yet)
                  </Label>
                </div>
                {!isNewStudent && (
                  <div className="space-y-2">
                    <Label htmlFor="studentId">Student ID</Label>
                    <Input id="studentId" value={studentId} onChange={(e) => setStudentId(e.target.value)} placeholder="Enter student ID" />
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="studentName">Student Name</Label>
                  <Input id="studentName" value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Enter student name" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="programType">Program Type</Label>
                <select
                  id="programType"
                  value={programType}
                  onChange={(e) => setProgramType(e.target.value as any)}
                  className="w-full rounded-md border px-3 py-2 bg-transparent text-foreground dark:bg-popover dark:text-popover-foreground border-input"
                >
                  <option value="">Select program type</option>
                  <option value="degree">Degree</option>
                  <option value="tvet">TVET</option>
                </select>

                {/* Program specific fields */}
                {programType === "degree" && (
                  <div className="mt-2">
                    <Label htmlFor="degreeProgram">Degree Program</Label>
                    <select id="degreeProgram" value={degreeProgram} onChange={(e) => setDegreeProgram(e.target.value)} className="w-full rounded-md border px-3 py-2 bg-transparent text-foreground dark:bg-popover dark:text-popover-foreground border-input">
                      <option value="">Select degree program</option>
                      <option value="Management">Management</option>
                      <option value="Accounting and Finance">Accounting and Finance</option>
                    </select>
                  </div>
                )}

                {programType === "tvet" && (
                  <div className="mt-2 space-y-1">
                    <Label>TVET Program(s)</Label>
                    <div className="grid gap-1">
                      {tvetList.map((p) => (
                        <label key={p} className="inline-flex items-center gap-2">
                          <input type="checkbox" checked={!!tvetPrograms[p]} onChange={(e) => setTvetPrograms((s) => ({ ...s, [p]: e.target.checked }))} />
                          <span className="text-sm">{p}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4 space-y-2">
                  <Label htmlFor="registrationMonth">Registration Month & Year</Label>
                  <Input id="registrationMonth" type="month" value={registrationMonth} onChange={(e) => setRegistrationMonth(e.target.value)} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input id="amount" type="number" value={String(amount)} onChange={(e) => setAmount(Number(e.target.value))} placeholder="5000" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="paymentMethod">Payment Method</Label>
                <Input id="paymentMethod" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} placeholder="Cash/Bank Transfer" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="receiptNo">Receipt Number</Label>
                <Input id="receiptNo" placeholder="Auto-generated" disabled />
              </div>
            </div>

            {/* Semester registration section */}
            <div className="border rounded-md p-4">
              <h3 className="text-lg font-medium">Semester Registration</h3>
              <p className="text-sm text-muted-foreground">Register this student for a semester (optional)</p>
              <div className="grid gap-4 md:grid-cols-2 mt-3">
                <div className="space-y-2">
                  <Label htmlFor="srProgramType">Program Type</Label>
                  <select id="srProgramType" value={srProgramType} onChange={(e) => setSrProgramType(e.target.value as any)} className="w-full rounded-md border px-3 py-2 bg-transparent text-foreground dark:bg-popover dark:text-popover-foreground border-input">
                    <option value="">Select program type</option>
                    <option value="degree">Degree</option>
                    <option value="tvet">TVET</option>
                  </select>

                  {srProgramType === "degree" && (
                    <div className="mt-2">
                      <Label htmlFor="srDegreeProgram">Degree Program</Label>
                      <select id="srDegreeProgram" value={srDegreeProgram} onChange={(e) => setSrDegreeProgram(e.target.value)} className="w-full rounded-md border px-3 py-2 bg-transparent text-foreground dark:bg-popover dark:text-popover-foreground border-input">
                        <option value="">Select degree program</option>
                        <option value="Management">Management</option>
                        <option value="Accounting and Finance">Accounting and Finance</option>
                      </select>
                    </div>
                  )}

                  {srProgramType === "tvet" && (
                    <div className="mt-2 space-y-1">
                      <Label>TVET Program(s)</Label>
                      <div className="grid gap-1">
                        {tvetList.map((p) => (
                          <label key={p} className="inline-flex items-center gap-2">
                            <input type="checkbox" checked={!!srTvetPrograms[p]} onChange={(e) => setSrTvetPrograms((s) => ({ ...s, [p]: e.target.checked }))} />
                            <span className="text-sm">{p}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="srYearLevel">Year Level</Label>
                  <select id="srYearLevel" value={srYearLevel} onChange={(e) => setSrYearLevel(e.target.value)} className="w-full rounded-md border px-3 py-2 bg-transparent text-foreground dark:bg-popover dark:text-popover-foreground border-input">
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                  </select>

                  <Label htmlFor="srSemester">Semester</Label>
                  <select id="srSemester" value={srSemester} onChange={(e) => setSrSemester(e.target.value)} className="w-full rounded-md border px-3 py-2 bg-transparent text-foreground dark:bg-popover dark:text-popover-foreground border-input">
                    <option value="1">1st Semester</option>
                    <option value="2">2nd Semester</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button type="submit">
                <DollarSign className="mr-2 h-4 w-4" />
                Record Payment
              </Button>
              <Button type="button" variant="outline">
                <Printer className="mr-2 h-4 w-4" />
                Print Receipt
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Unpaid Registration Fees */}
      <Card>
        <CardHeader>
          <CardTitle>Unpaid Registration Fees</CardTitle>
          <CardDescription>Students who haven't paid their registration fee yet</CardDescription>
          <div className="flex items-center gap-2 pt-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by student ID or name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Program</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingStudents.length > 0 ? (
                pendingStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.studentId}</TableCell>
                    <TableCell>{student.firstName} {student.lastName}</TableCell>
                    <TableCell>{student.program}</TableCell>
                    <TableCell>
                      <Input value={String(amounts[student.id] ?? 100)} type="number" onChange={(e) => setAmounts((s) => ({ ...s, [student.id]: Number(e.target.value) }))} />
                    </TableCell>
                    <TableCell>{new Intl.DateTimeFormat('en-CA').format(new Date())}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">Pending</Badge>
                        <Button size="sm" onClick={() => recordPaymentForStudent(student)}>Register & Approve</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                unpaidStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.id}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.program}</TableCell>
                    <TableCell>${new Intl.NumberFormat('en-US').format(student.amount)}</TableCell>
                    <TableCell>{student.dueDate}</TableCell>
                    <TableCell>
                      <Badge variant="destructive">Unpaid</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default function RegistrationFeesPage() {
  return (
    <DashboardLayout>
      <RegistrationFeesContent />
    </DashboardLayout>
  )
}
