"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/finance/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/finance/ui/button"
import { Input } from "@/components/finance/ui/input"
import { Label } from "@/components/finance/ui/label"
import { Badge } from "@/components/finance/ui/badge"
import { Search, Printer, DollarSign, UserPlus, AlertCircle } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/finance/ui/table"

function RegistrationFeesContent() {
  const [searchQuery, setSearchQuery] = useState("")

  const unpaidStudents = [
    { id: "STU001", name: "John Doe", program: "Computer Science", amount: 5000, dueDate: "2024-01-15" },
    { id: "STU002", name: "Jane Smith", program: "Business Admin", amount: 5000, dueDate: "2024-01-15" },
    { id: "STU003", name: "Mike Johnson", program: "Engineering", amount: 5000, dueDate: "2024-01-15" },
  ]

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
          <form className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID</Label>
                <Input id="studentId" placeholder="Enter student ID" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="studentName">Student Name</Label>
                <Input id="studentName" placeholder="Enter student name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="program">Program</Label>
                <Input id="program" placeholder="Enter program" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input id="amount" type="number" placeholder="5000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="paymentMethod">Payment Method</Label>
                <Input id="paymentMethod" placeholder="Cash/Bank Transfer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="receiptNo">Receipt Number</Label>
                <Input id="receiptNo" placeholder="Auto-generated" disabled />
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
              {unpaidStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium">{student.id}</TableCell>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.program}</TableCell>
                  <TableCell>${student.amount.toLocaleString()}</TableCell>
                  <TableCell>{student.dueDate}</TableCell>
                  <TableCell>
                    <Badge variant="destructive">Unpaid</Badge>
                  </TableCell>
                </TableRow>
              ))}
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
