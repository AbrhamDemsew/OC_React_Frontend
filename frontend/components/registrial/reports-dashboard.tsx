"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Download, FileText, Users, BookOpen, TrendingUp, Calendar } from "lucide-react"
import { dataStore } from "@/lib/data-store"

export function ReportsDashboard() {
  const [selectedReport, setSelectedReport] = useState<string>("enrollment")

  const students = dataStore.getStudents()
  const courses = dataStore.getCourses()
  const sections = dataStore.getSections()
  const registrations = dataStore.getRegistrations()
  const addDropRequests = dataStore.getAddDropRequests()
  const payments = dataStore.getPayments()

  // Calculate statistics
  const activeStudents = students.filter((s) => s.status === "active").length
  const totalEnrollments = registrations.filter((r) => r.status === "enrolled").length
  const pendingRequests = addDropRequests.filter((r) => r.status === "pending").length
  const verifiedPayments = payments.filter((p) => p.status === "verified").length

  // Enrollment by course
  const enrollmentByCourse = sections
    .map((section) => {
      const course = courses.find((c) => c.id === section.courseId)
      const enrollmentCount = registrations.filter((r) => r.sectionId === section.id && r.status === "enrolled").length
      return {
        courseCode: course?.courseCode || "",
        courseName: course?.courseName || "",
        section: section.sectionCode,
        enrolled: enrollmentCount,
        capacity: section.capacity,
        percentage: Math.round((enrollmentCount / section.capacity) * 100),
      }
    })
    .sort((a, b) => b.enrolled - a.enrolled)

  // Enrollment by program
  const enrollmentByProgram = students.reduce(
    (acc, student) => {
      if (student.status === "active") {
        acc[student.program] = (acc[student.program] || 0) + 1
      }
      return acc
    },
    {} as Record<string, number>,
  )

  const programData = Object.entries(enrollmentByProgram)
    .map(([program, count]) => ({
      program,
      count,
    }))
    .sort((a, b) => b.count - a.count)

  // Add/Drop statistics
  const addDropStats = {
    total: addDropRequests.length,
    pending: addDropRequests.filter((r) => r.status === "pending").length,
    approved: addDropRequests.filter((r) => r.status === "approved").length,
    rejected: addDropRequests.filter((r) => r.status === "rejected").length,
    addRequests: addDropRequests.filter((r) => r.requestType === "add").length,
    dropRequests: addDropRequests.filter((r) => r.requestType === "drop").length,
  }

  // Payment statistics
  const paymentStats = {
    total: payments.length,
    verified: payments.filter((p) => p.status === "verified").length,
    pending: payments.filter((p) => p.status === "pending").length,
    failed: payments.filter((p) => p.status === "failed").length,
    totalAmount: payments.filter((p) => p.status === "verified").reduce((sum, p) => sum + p.amount, 0),
    pendingAmount: payments.filter((p) => p.status === "pending").reduce((sum, p) => sum + p.amount, 0),
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
    }).format(amount)
  }

  const handleDownloadReport = () => {
    // In a real application, this would generate and download a CSV or PDF
    alert("Report download functionality would be implemented here")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground mb-2">Registration Reports</h2>
          <p className="text-muted-foreground">View enrollment statistics and generate reports</p>
        </div>
        <Button onClick={handleDownloadReport} className="gap-2">
          <Download className="h-4 w-4" />
          Download Report
        </Button>
      </div>

      {/* Report Type Selector */}
      <Card>
        <CardHeader>
          <CardTitle>Select Report Type</CardTitle>
          <CardDescription>Choose the type of report to view</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="reportType" className="sr-only">
                Report Type
              </Label>
              <Select value={selectedReport} onValueChange={setSelectedReport}>
                <SelectTrigger id="reportType">
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="enrollment">Course Enrollment Report</SelectItem>
                  <SelectItem value="program">Program Distribution Report</SelectItem>
                  <SelectItem value="add-drop">Add/Drop Statistics</SelectItem>
                  <SelectItem value="payments">Payment Summary</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overview Statistics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-4 w-4 text-chart-1" />
              Active Students
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{activeStudents}</div>
            <p className="text-xs text-muted-foreground mt-1">Currently enrolled</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-chart-2" />
              Total Enrollments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalEnrollments}</div>
            <p className="text-xs text-muted-foreground mt-1">Course registrations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <FileText className="h-4 w-4 text-chart-3" />
              Pending Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{pendingRequests}</div>
            <p className="text-xs text-muted-foreground mt-1">Add/Drop requests</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-chart-4" />
              Verified Payments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{verifiedPayments}</div>
            <p className="text-xs text-muted-foreground mt-1">Payment confirmations</p>
          </CardContent>
        </Card>
      </div>

      {/* Course Enrollment Report */}
      {selectedReport === "enrollment" && (
        <Card>
          <CardHeader>
            <CardTitle>Course Enrollment Report</CardTitle>
            <CardDescription>Enrollment statistics by course section</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {enrollmentByCourse.map((item, index) => (
                <div key={index} className="p-4 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {item.courseCode} - {item.courseName}
                      </h3>
                      <p className="text-sm text-muted-foreground">Section {item.section}</p>
                    </div>
                    <Badge
                      variant={item.percentage >= 90 ? "destructive" : item.percentage >= 70 ? "secondary" : "default"}
                    >
                      {item.percentage}% Full
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-muted-foreground">
                      Enrolled: <span className="font-medium text-foreground">{item.enrolled}</span>
                    </span>
                    <span className="text-muted-foreground">
                      Capacity: <span className="font-medium text-foreground">{item.capacity}</span>
                    </span>
                    <span className="text-muted-foreground">
                      Available: <span className="font-medium text-foreground">{item.capacity - item.enrolled}</span>
                    </span>
                  </div>
                  <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary transition-all" style={{ width: `${item.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Program Distribution Report */}
      {selectedReport === "program" && (
        <Card>
          <CardHeader>
            <CardTitle>Program Distribution Report</CardTitle>
            <CardDescription>Student enrollment by academic program</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {programData.map((item, index) => (
                <div key={index} className="p-4 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-foreground">{item.program}</h3>
                    <Badge variant="secondary">{item.count} students</Badge>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-chart-1 transition-all"
                      style={{ width: `${(item.count / activeStudents) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {Math.round((item.count / activeStudents) * 100)}% of total students
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add/Drop Statistics */}
      {selectedReport === "add-drop" && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Add/Drop Request Summary</CardTitle>
              <CardDescription>Overview of all add/drop requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm font-medium text-foreground">Total Requests</span>
                  <Badge variant="secondary">{addDropStats.total}</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm font-medium text-foreground">Pending</span>
                  <Badge variant="secondary">{addDropStats.pending}</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm font-medium text-foreground">Approved</span>
                  <Badge variant="default">{addDropStats.approved}</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm font-medium text-foreground">Rejected</span>
                  <Badge variant="destructive">{addDropStats.rejected}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Request Type Breakdown</CardTitle>
              <CardDescription>Distribution of add vs drop requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-foreground">Add Requests</h3>
                    <Badge variant="default">{addDropStats.addRequests}</Badge>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-chart-2 transition-all"
                      style={{ width: `${(addDropStats.addRequests / addDropStats.total) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {Math.round((addDropStats.addRequests / addDropStats.total) * 100)}% of total
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-foreground">Drop Requests</h3>
                    <Badge variant="secondary">{addDropStats.dropRequests}</Badge>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-chart-3 transition-all"
                      style={{ width: `${(addDropStats.dropRequests / addDropStats.total) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {Math.round((addDropStats.dropRequests / addDropStats.total) * 100)}% of total
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Payment Summary */}
      {selectedReport === "payments" && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Payment Status Summary</CardTitle>
              <CardDescription>Overview of payment verifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm font-medium text-foreground">Total Payments</span>
                  <Badge variant="secondary">{paymentStats.total}</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm font-medium text-foreground">Verified</span>
                  <Badge variant="default">{paymentStats.verified}</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm font-medium text-foreground">Pending</span>
                  <Badge variant="secondary">{paymentStats.pending}</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm font-medium text-foreground">Failed</span>
                  <Badge variant="destructive">{paymentStats.failed}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Amount Summary</CardTitle>
              <CardDescription>Financial overview of payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-lg border border-border">
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Total Verified</h3>
                  <div className="text-2xl font-bold text-foreground">{formatCurrency(paymentStats.totalAmount)}</div>
                  <p className="text-xs text-muted-foreground mt-1">From {paymentStats.verified} verified payments</p>
                </div>

                <div className="p-4 rounded-lg border border-border">
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Pending Amount</h3>
                  <div className="text-2xl font-bold text-foreground">{formatCurrency(paymentStats.pendingAmount)}</div>
                  <p className="text-xs text-muted-foreground mt-1">From {paymentStats.pending} pending payments</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle>Export Options</CardTitle>
          <CardDescription>Download reports in various formats</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={handleDownloadReport} className="gap-2 bg-transparent">
              <FileText className="h-4 w-4" />
              Export as PDF
            </Button>
            <Button variant="outline" onClick={handleDownloadReport} className="gap-2 bg-transparent">
              <FileText className="h-4 w-4" />
              Export as CSV
            </Button>
            <Button variant="outline" onClick={handleDownloadReport} className="gap-2 bg-transparent">
              <Calendar className="h-4 w-4" />
              Schedule Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
