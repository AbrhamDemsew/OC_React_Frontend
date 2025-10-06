"use client"

import { useState } from "react"
import { dataStore } from "@/lib/data-store"
import RegisterStudent from "@/components/registration/register-student"
import { AddDropRequests } from "@/components/registration/add-drop-requests"
import { PaymentVerification } from "@/components/registration/payment-verification"
import { ScheduleViewer } from "@/components/registration/schedule-viewer"
import { ReportsDashboard } from "@/components/registration/reports-dashboard"
import { NewStudentRegistration } from "@/components/registration/new-student-registration"
import { AcademicRecords } from "@/components/registration/academic-records"
import { SemesterTracking } from "@/components/registration/semester-tracking"
import { Sidebar } from "@/components/registration/sidebar"
import { RegistrationHeader } from "@/components/registration/header"
import { ProfilePage } from "@/components/registration/profile-page"
import { SettingsPage } from "@/components/registration/settings-page"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UserPlus, FileEdit, CreditCard, FileText, BookOpen, ClipboardList } from "lucide-react"

type TabType =
  | "overview"
  | "new-student"
  | "register"
  | "add-drop"
  | "payments"
  | "schedules"
  | "reports"
  | "academic"
  | "semester"
  | "profile"
  | "settings"
export default function RegistrationPortal() {
  const [activeTab, setActiveTab] = useState<TabType>("overview")
  // Wrapper to ensure type safety for setActiveTab
  const handleSetActiveTab = (tab: string) => {
    setActiveTab(tab as TabType)
  }

  const pendingRequests = dataStore.getPendingAddDropRequests().length
  const pendingPayments = dataStore.getPayments().filter((p) => p.status === "pending").length

  return (
    <>
      <RegistrationHeader setActiveTab={handleSetActiveTab} />
      <div className="flex min-h-screen bg-background">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={handleSetActiveTab}
          pendingRequests={pendingRequests}
          pendingPayments={pendingPayments}
        />

        <main className="flex-1 lg:ml-64 transition-all duration-300">
          <div className="container mx-auto px-6 py-8">
            {/* Content */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-2">Dashboard Overview</h2>
                  <p className="text-muted-foreground">Quick access to registration tasks and statistics</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {/* Registered Students This Semester Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5 text-blue-500" />
                        Registered This Semester
                      </CardTitle>
                      <CardDescription>Students registered for the current semester</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-foreground">
                        {(() => {
                          const now = new Date();
                          const year = now.getFullYear();
                          // Assume 'Fall' for Aug-Dec, 'Spring' for Jan-Jul
                          const month = now.getMonth() + 1;
                          const semester = month >= 8 ? 'Fall' : 'Spring';
                          return dataStore.getSemesterEnrollments().filter(e => e.year === year && e.semester === semester && e.status === 'enrolled').length;
                        })()}
                      </div>
                      <Button variant="link" className="mt-2 px-0" onClick={() => setActiveTab("register")}>View registrations →</Button>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileEdit className="h-5 w-5 text-chart-1" />
                        Pending Requests
                      </CardTitle>
                      <CardDescription>Add/Drop requests awaiting processing</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-foreground">{pendingRequests}</div>
                      <Button variant="link" className="mt-2 px-0" onClick={() => setActiveTab("add-drop")}>Process requests →</Button>
                    </CardContent>
                  </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5 text-chart-2" />
                      Pending Payments
                    </CardTitle>
                    <CardDescription>Payments awaiting verification</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-foreground">{pendingPayments}</div>
                    <Button variant="link" className="mt-2 px-0" onClick={() => setActiveTab("payments")}>
                      Verify payments →
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <UserPlus className="h-5 w-5 text-chart-3" />
                      Active Students
                    </CardTitle>
                    <CardDescription>Currently enrolled students</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-foreground">
                      {dataStore.getStudents().filter((s) => s.status === "active").length}
                    </div>
                    <Button variant="link" className="mt-2 px-0" onClick={() => setActiveTab("register")}>
                      Register student →
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common registration tasks</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                  <Button
                    variant="outline"
                    className="justify-start gap-2 h-auto py-4 bg-transparent"
                    onClick={() => setActiveTab("new-student")}
                  >
                    <UserPlus className="h-5 w-5" />
                    <div className="text-left">
                      <div className="font-medium">Register New Student</div>
                      <div className="text-xs text-muted-foreground">Create student profile</div>
                    </div>
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start gap-2 h-auto py-4 bg-transparent"
                    onClick={() => setActiveTab("register")}
                  >
                    <UserPlus className="h-5 w-5" />
                    <div className="text-left">
                      <div className="font-medium">Register Student</div>
                      <div className="text-xs text-muted-foreground">Enroll student in courses</div>
                    </div>
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start gap-2 h-auto py-4 bg-transparent"
                    onClick={() => setActiveTab("add-drop")}
                  >
                    <FileEdit className="h-5 w-5" />
                    <div className="text-left">
                      <div className="font-medium">Process Add/Drop</div>
                      <div className="text-xs text-muted-foreground">Handle schedule changes</div>
                    </div>
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start gap-2 h-auto py-4 bg-transparent"
                    onClick={() => setActiveTab("reports")}
                  >
                    <FileText className="h-5 w-5" />
                    <div className="text-left">
                      <div className="font-medium">Generate Reports</div>
                      <div className="text-xs text-muted-foreground">View enrollment statistics</div>
                    </div>
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start gap-2 h-auto py-4 bg-transparent"
                    onClick={() => setActiveTab("academic")}
                  >
                    <BookOpen className="h-5 w-5" />
                    <div className="text-left">
                      <div className="font-medium">View Academic Records</div>
                      <div className="text-xs text-muted-foreground">Grades and transcripts</div>
                    </div>
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start gap-2 h-auto py-4 bg-transparent"
                    onClick={() => setActiveTab("semester")}
                  >
                    <ClipboardList className="h-5 w-5" />
                    <div className="text-left">
                      <div className="font-medium">Track Semester Enrollment</div>
                      <div className="text-xs text-muted-foreground">View enrollment history</div>
                    </div>
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "new-student" && <NewStudentRegistration />}
          {activeTab === "register" && <RegisterStudent />}
          {activeTab === "add-drop" && <AddDropRequests />}
          {activeTab === "payments" && <PaymentVerification />}
          {activeTab === "schedules" && <ScheduleViewer />}
          {activeTab === "reports" && <ReportsDashboard />}
          {activeTab === "academic" && <AcademicRecords />}
          {activeTab === "semester" && <SemesterTracking />}
          {activeTab === "profile" && <ProfilePage />}
          {activeTab === "settings" && <SettingsPage />}
        </div>
      </main>
      </div>
    </>
  )
}
