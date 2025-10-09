"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/finance/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/finance/ui/button"
import { Input } from "@/components/finance/ui/input"
import { Label } from "@/components/finance/ui/label"
import { Badge } from "@/components/finance/ui/badge"
import { Search, Printer, DollarSign, Calendar, Send, FileText } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

function MonthlyFeesContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMonth, setSelectedMonth] = useState("2024-01") // use YYYY-MM for month picker semantics
  const [filterProgram, setFilterProgram] = useState("")
  const [filterField, setFilterField] = useState("")
  const [filterYear, setFilterYear] = useState("")
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null)
  const [payAmount, setPayAmount] = useState<number | "">(1500)
  const [monthsAhead, setMonthsAhead] = useState<number>(0)
  const [mounted, setMounted] = useState(false)

  // Mock students data with payment history
  const [students, setStudents] = useState(() => [
    {
      id: "STU001",
      name: "John Doe",
      program: "Computer Science",
      field: "Software",
      year: "2",
      semester: "1",
      monthlyFee: 1500,
      paymentHistory: [
        { month: "2024-01", amount: 1500, status: "paid", date: "2024-01-05" },
      ],
    },
    {
      id: "STU002",
      name: "Jane Smith",
      program: "Business Admin",
      field: "Marketing",
      year: "1",
      semester: "1",
      monthlyFee: 1500,
      paymentHistory: [],
    },
    {
      id: "STU003",
      name: "Mike Johnson",
      program: "Engineering",
      field: "Electrical",
      year: "3",
      semester: "2",
      monthlyFee: 1500,
      paymentHistory: [
        { month: "2024-01", amount: 1500, status: "paid", date: "2024-01-08" },
      ],
    },
    {
      id: "STU004",
      name: "Sarah Williams",
      program: "Computer Science",
      field: "Networks",
      year: "1",
      semester: "1",
      monthlyFee: 1500,
      paymentHistory: [],
    },
    {
      id: "STU005",
      name: "Tom Brown",
      program: "Business Admin",
      field: "Accounting",
      year: "4",
      semester: "2",
      monthlyFee: 1500,
      paymentHistory: [
        { month: "2024-01", amount: 1500, status: "paid", date: "2024-01-10" },
      ],
    },
  ])

  // helpers
  const formatCurrency = (n: number) => new Intl.NumberFormat("en-US").format(n)

  function handleFindStudent() {
    const q = searchQuery.trim()
    if (!q) {
      alert('Please enter a student ID to search')
      return
    }
    const found = students.find((s) => s.id.toLowerCase() === q.toLowerCase())
    if (!found) {
      alert('Student not found')
      return
    }
    setSelectedStudentId(found.id)
    setPayAmount(found.monthlyFee)
  }

  // stats computed for the selectedMonth
  const paidCount = students.filter((s) => s.paymentHistory.some((h) => h.month === selectedMonth && h.status === "paid")).length
  const unpaidCount = students.filter((s) => !s.paymentHistory.some((h) => h.month === selectedMonth && h.status === "paid")).length
  const totalCollected = students
    .flatMap((s) => s.paymentHistory)
    .filter((h) => h.month === selectedMonth && h.status === "paid")
    .reduce((sum, h) => sum + (h.amount || 0), 0)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    // Render a minimal static shell until client has mounted to avoid SSR/CSR attribute mismatches
    return (
      <div className="space-y-6 p-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Monthly Fees</h1>
          <p className="text-muted-foreground">Record monthly tuition payments and track payment status</p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">This Month Collection</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">-</div>
              <p className="text-xs text-muted-foreground">- students paid</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Paid</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">-</div>
              <p className="text-xs text-muted-foreground">Students</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Unpaid</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">-</div>
              <p className="text-xs text-muted-foreground">Students</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Payment Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">-</div>
              <p className="text-xs text-muted-foreground">On-time payments</p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Monthly Fees</h1>
        <p className="text-muted-foreground">Record monthly tuition payments and track payment status</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month Collection</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${formatCurrency(totalCollected)}</div>
            <p className="text-xs text-muted-foreground">{paidCount} students paid</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paid</CardTitle>
            <Calendar className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{paidCount}</div>
            <p className="text-xs text-muted-foreground">Students</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unpaid</CardTitle>
            <Calendar className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unpaidCount}</div>
            <p className="text-xs text-muted-foreground">Students</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Payment Rate</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{students.length > 0 ? Math.round((paidCount / students.length) * 100) : 0}%</div>
            <p className="text-xs text-muted-foreground">On-time payments</p>
          </CardContent>
        </Card>
      </div>

      {/* Record Payment Form */}
      <Card>
        <CardHeader>
          <CardTitle>Record Monthly Payment</CardTitle>
          <CardDescription>Enter student details to record a monthly tuition payment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID (search or pick from unpaid list)</Label>
                <div className="flex gap-2">
                  <Input
                    id="studentId"
                    placeholder="Enter student ID"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        handleFindStudent()
                      }
                    }}
                  />
                  <Button type="button" onClick={handleFindStudent}>
                    Find
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="month">Month (base)</Label>
                <Input id="month" type="month" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input id="amount" type="number" value={typeof payAmount === 'number' ? payAmount : ''} onChange={(e) => setPayAmount(Number(e.target.value || 0))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="monthsAhead">Future months to pay (0 = only selected)</Label>
                <Input id="monthsAhead" type="number" min={0} value={monthsAhead} onChange={(e) => setMonthsAhead(Number(e.target.value || 0))} />
              </div>
            </div>

            {/* Student info card (shows after Find or when a student row is selected) */}
            <div>
              {selectedStudentId ? (
                (() => {
                  const st = students.find((s) => s.id === selectedStudentId)
                  if (!st) return null
                  return (
                    <Card className="mb-4">
                      <CardHeader>
                        <CardTitle className="text-sm">Student Info</CardTitle>
                        <CardDescription className="text-xs">Confirmed student to record payment for</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <p className="text-xs text-muted-foreground">Name</p>
                            <div className="font-medium">{st.name}</div>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Student ID</p>
                            <div className="font-medium">{st.id}</div>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Program</p>
                            <div className="font-medium">{st.program}</div>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Field</p>
                            <div className="font-medium">{st.field}</div>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Year</p>
                            <div className="font-medium">{st.year}</div>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Semester</p>
                            <div className="font-medium">{st.semester}</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })()
              ) : (
                <p className="text-sm text-muted-foreground mb-4">No student selected. Use the Find button or pick a student from the unpaid list.</p>
              )}
            </div>

            <div className="flex gap-2">
              <Button
                disabled={!selectedStudentId}
                onClick={() => {
                  // If user hasn't selected student but searchQuery contains an ID, try to find
                  if (!selectedStudentId && searchQuery.trim()) {
                    const s = students.find((st) => st.id.toLowerCase() === searchQuery.trim().toLowerCase())
                    if (s) setSelectedStudentId(s.id)
                  }
                  // prefer the explicit selectedStudentId; fall back to searchQuery
                  const studentIdToUse = selectedStudentId || searchQuery.trim()
                  if (!studentIdToUse) {
                    alert('Please enter or select a student ID')
                    return
                  }

                  const idx = students.findIndex((s) => s.id === studentIdToUse)
                  if (idx === -1) {
                    alert('Student not found')
                    return
                  }

                  const updated = [...students]
                  const student = { ...updated[idx] }
                  const base = selectedMonth
                  const monthsToPay: string[] = []
                  // helper to increment month strings YYYY-MM
                  function addMonths(monthStr: string, add: number) {
                    const [y, m] = monthStr.split('-').map(Number)
                    const date = new Date(y, m - 1 + add, 1)
                    const mm = String(date.getMonth() + 1).padStart(2, '0')
                    return `${date.getFullYear()}-${mm}`
                  }

                  for (let i = 0; i <= monthsAhead; i++) {
                    monthsToPay.push(addMonths(base, i))
                  }

                  const today = new Date().toISOString().slice(0, 10)
                  monthsToPay.forEach((m) => {
                    const exists = student.paymentHistory.some((h) => h.month === m && h.status === 'paid')
                    if (!exists) {
                      student.paymentHistory = [
                        ...student.paymentHistory,
                        { month: m, amount: Number(payAmount) || student.monthlyFee, status: 'paid', date: today },
                      ]
                    }
                  })

                  updated[idx] = student
                  setStudents(updated)
                  alert(`Recorded payment for ${student.name} for ${monthsToPay.join(', ')}`)
                }}
              >
                <DollarSign className="mr-2 h-4 w-4" />
                Record Payment
              </Button>
              <Button type="button" variant="outline">
                <Printer className="mr-2 h-4 w-4" />
                Print Receipt
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Payment Status (show unpaid students only, with search & filters) */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Payment Status</CardTitle>
          <CardDescription>View and manage monthly tuition payments for all students</CardDescription>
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

            <div className="flex gap-2">
              <Input placeholder="Program" value={filterProgram} onChange={(e) => setFilterProgram(e.target.value)} />
              <Input placeholder="Field" value={filterField} onChange={(e) => setFilterField(e.target.value)} />
              <Input placeholder="Year" value={filterYear} onChange={(e) => setFilterYear(e.target.value)} />
            </div>

            <Button variant="outline">
              <Send className="mr-2 h-4 w-4" />
              Send Reminders
            </Button>
            <Button variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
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
                <TableHead>Payment Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students
                // first filter by unpaid for the selectedMonth
                .filter((s) => !s.paymentHistory.some((h) => h.month === selectedMonth && h.status === 'paid'))
                // then apply search and filters
                .filter((s) => {
                  const q = searchQuery.trim().toLowerCase()
                  if (q) {
                    return s.id.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)
                  }
                  return true
                })
                .filter((s) => (filterProgram ? s.program.toLowerCase().includes(filterProgram.toLowerCase()) : true))
                .filter((s) => (filterField ? s.field.toLowerCase().includes(filterField.toLowerCase()) : true))
                .filter((s) => (filterYear ? s.year === filterYear : true))
                .map((student) => (
                  <TableRow key={student.id} onClick={() => setSelectedStudentId(student.id)} className="cursor-pointer hover:bg-muted">
                    <TableCell className="font-medium">{student.id}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.program}</TableCell>
                    <TableCell>${formatCurrency(student.monthlyFee)}</TableCell>
                    <TableCell>
                      {/* show last payment date for context */}
                      {student.paymentHistory.length > 0 ? student.paymentHistory[student.paymentHistory.length - 1].date : '-'}
                    </TableCell>
                    <TableCell>
                      <Badge variant="destructive">Unpaid</Badge>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>

          {/* Student Payment History */}
          {selectedStudentId ? (
            <div className="mt-6">
              <h3 className="text-lg font-medium">Payment History</h3>
              {students.filter((s) => s.id === selectedStudentId).map((s) => (
                <div key={s.id} className="mt-2">
                  <p className="text-sm">{s.name} — {s.program} / {s.field} — Year {s.year}</p>
                  <Table className="mt-2">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Month</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {s.paymentHistory.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4}>No payments recorded</TableCell>
                        </TableRow>
                      ) : (
                        s.paymentHistory
                          .slice()
                          .sort((a, b) => a.month.localeCompare(b.month))
                          .map((h) => (
                            <TableRow key={h.month}>
                              <TableCell>{h.month}</TableCell>
                              <TableCell>${formatCurrency(h.amount)}</TableCell>
                              <TableCell>{h.date}</TableCell>
                              <TableCell>
                                {h.status === 'paid' ? (
                                  <Badge className="bg-green-600">Paid</Badge>
                                ) : (
                                  <Badge variant="destructive">Unpaid</Badge>
                                )}
                              </TableCell>
                            </TableRow>
                          ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              ))}
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  )
}

export default function MonthlyFeesPage() {
  return (
    <DashboardLayout>
      <MonthlyFeesContent />
    </DashboardLayout>
  )
}
