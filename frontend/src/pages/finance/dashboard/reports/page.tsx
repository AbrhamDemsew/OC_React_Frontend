"use client"

import { DashboardLayout } from "@/components/finance/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/finance/ui/card"
import { Button } from "@/components/finance/ui/button"
import { Download, FileText, TrendingUp, Users, DollarSign } from "lucide-react"

const reports = [
  {
    title: "Daily Collection Report",
    description: "Summary of today's payment collections",
    icon: DollarSign,
  },
  {
    title: "Monthly Revenue Report",
    description: "Detailed revenue breakdown for the month",
    icon: TrendingUp,
  },
  {
    title: "Outstanding Payments",
    description: "List of all pending and overdue payments",
    icon: FileText,
  },
  {
    title: "Student Payment Status",
    description: "Payment status for all enrolled students",
    icon: Users,
  },
]

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Reports</h1>
          <p className="text-muted-foreground">Generate and download financial reports</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {reports.map((report) => (
            <Card key={report.title}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <report.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{report.title}</CardTitle>
                      <CardDescription className="mt-1">{report.description}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Button className="flex-1">
                    <FileText className="mr-2 h-4 w-4" />
                    Generate
                  </Button>
                  <Button variant="outline">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Custom Report</CardTitle>
            <CardDescription>Generate a custom report with specific parameters</CardDescription>
          </CardHeader>
          <CardContent>
            <Button>Create Custom Report</Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
