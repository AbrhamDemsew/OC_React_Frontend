"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AdminHeader } from "@/components/admin/admin-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockAdminProfile, mockAllStudents, mockAllCourses, mockAllStaff } from "@/lib/mock-data"
import { FileText, Download, Users, BookOpen, TrendingUp, Award, Calendar } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function AdminReportsPage() {
  const router = useRouter()
  const [reportType, setReportType] = useState("enrollment")
  const [semester, setSemester] = useState("1-2024")
  const { toast } = useToast()

  const handleLogout = () => {
    router.push("/")
  }

  const handleGenerateReport = () => {
    toast({
      title: "Report Generated",
      description: "Your report has been generated successfully and is ready for download.",
    })
  }

  const reportTypes = [
    {
      id: "enrollment",
      name: "Enrollment Report",
      description: "Student enrollment statistics and trends",
      icon: Users,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10",
    },
    {
      id: "performance",
      name: "Student Performance Report",
      description: "Academic performance and grade distribution",
      icon: Award,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-500/10",
    },
    {
      id: "course",
      name: "Course Report",
      description: "Course enrollment and capacity analysis",
      icon: BookOpen,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-500/10",
    },
    {
      id: "staff",
      name: "Staff Assignment Report",
      description: "Teacher course assignments and workload",
      icon: Users,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-500/10",
    },
    {
      id: "attendance",
      name: "Attendance Report",
      description: "Student attendance rates across courses",
      icon: Calendar,
      color: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-500/10",
    },
    {
      id: "trends",
      name: "Academic Trends Report",
      description: "Historical data and trend analysis",
      icon: TrendingUp,
      color: "text-cyan-600 dark:text-cyan-400",
      bgColor: "bg-cyan-500/10",
    },
  ]

  // Calculate some statistics for the preview
  const totalStudents = mockAllStudents.length
  const avgGPA = (mockAllStudents.reduce((sum, s) => sum + s.gpa, 0) / totalStudents).toFixed(2)
  const totalCourses = mockAllCourses.length
  const totalStaff = mockAllStaff.length
  const avgEnrollment = Math.round(mockAllCourses.reduce((sum, c) => sum + c.enrolledStudents, 0) / totalCourses)

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader profile={mockAdminProfile} onLogout={handleLogout} />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Reports & Analytics</h1>
          <p className="text-muted-foreground">Generate comprehensive reports for data-driven decisions</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                  <p className="text-3xl font-bold mt-2">{totalStudents}</p>
                </div>
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                  <Users className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Average GPA</p>
                  <p className="text-3xl font-bold mt-2">{avgGPA}</p>
                </div>
                <div className="bg-green-500/10 text-green-600 dark:text-green-400 p-3 rounded-full">
                  <Award className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Courses</p>
                  <p className="text-3xl font-bold mt-2">{totalCourses}</p>
                </div>
                <div className="bg-blue-500/10 text-blue-600 dark:text-blue-400 p-3 rounded-full">
                  <BookOpen className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Available Reports</CardTitle>
                <CardDescription>Select a report type to generate</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {reportTypes.map((report) => {
                    const Icon = report.icon
                    return (
                      <div
                        key={report.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          reportType === report.id ? "border-primary bg-accent" : "hover:bg-accent/50"
                        }`}
                        onClick={() => setReportType(report.id)}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`${report.bgColor} ${report.color} p-2 rounded-lg`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">{report.name}</h3>
                            <p className="text-sm text-muted-foreground">{report.description}</p>
                          </div>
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
                <CardTitle>Generate Report</CardTitle>
                <CardDescription>Configure and download report</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Report Type</label>
                  <Select value={reportType} onValueChange={setReportType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {reportTypes.map((report) => (
                        <SelectItem key={report.id} value={report.id}>
                          {report.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Semester</label>
                  <Select value={semester} onValueChange={setSemester}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-2024">Semester 1, 2024</SelectItem>
                      <SelectItem value="2-2023">Semester 2, 2023</SelectItem>
                      <SelectItem value="1-2023">Semester 1, 2023</SelectItem>
                      <SelectItem value="2-2022">Semester 2, 2022</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-4 space-y-2">
                  <Button className="w-full" onClick={handleGenerateReport}>
                    <FileText className="mr-2 h-4 w-4" />
                    Generate Report
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Download className="mr-2 h-4 w-4" />
                    Download as PDF
                  </Button>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-semibold mb-3 text-sm">Quick Stats</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Students:</span>
                      <Badge variant="secondary">{totalStudents}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Courses:</span>
                      <Badge variant="secondary">{totalCourses}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Staff Members:</span>
                      <Badge variant="secondary">{totalStaff}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Avg Enrollment:</span>
                      <Badge variant="secondary">{avgEnrollment}</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
