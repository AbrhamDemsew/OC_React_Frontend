"use client"

import { useState } from "react"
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
  const [selectedMonth, setSelectedMonth] = useState("january")

  const monthlyPayments = [
    { id: "STU001", name: "John Doe", program: "Computer Science", amount: 1500, status: "paid", date: "2024-01-05" },
    { id: "STU002", name: "Jane Smith", program: "Business Admin", amount: 1500, status: "unpaid", date: "-" },
    { id: "STU003", name: "Mike Johnson", program: "Engineering", amount: 1500, status: "paid", date: "2024-01-08" },
    { id: "STU004", name: "Sarah Williams", program: "Computer Science", amount: 1500, status: "unpaid", date: "-" },
    { id: "STU005", name: "Tom Brown", program: "Business Admin", amount: 1500, status: "paid", date: "2024-01-10" },
  ]

  const paidCount = monthlyPayments.filter((p) => p.status === "paid").length
  const unpaidCount = monthlyPayments.filter((p) => p.status === "unpaid").length
  const totalCollected = monthlyPayments.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0)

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
            <div className="text-2xl font-bold">${totalCollected.toLocaleString()}</div>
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
            <div className="text-2xl font-bold">{Math.round((paidCount / monthlyPayments.length) * 100)}%</div>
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
          <form className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID</Label>
                <Input id="studentId" placeholder="Enter student ID" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="month">Month</Label>
                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="january">January 2024</SelectItem>
                    <SelectItem value="february">February 2024</SelectItem>
                    <SelectItem value="march">March 2024</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input id="amount" type="number" placeholder="1500" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="paymentMethod">Payment Method</Label>
                <Input id="paymentMethod" placeholder="Cash/Bank Transfer" />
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

      {/* Monthly Payment Status */}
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
              {monthlyPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-medium">{payment.id}</TableCell>
                  <TableCell>{payment.name}</TableCell>
                  <TableCell>{payment.program}</TableCell>
                  <TableCell>${payment.amount.toLocaleString()}</TableCell>
                  <TableCell>{payment.date}</TableCell>
                  <TableCell>
                    {payment.status === "paid" ? (
                      <Badge variant="default" className="bg-green-600">
                        Paid
                      </Badge>
                    ) : (
                      <Badge variant="destructive">Unpaid</Badge>
                    )}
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

export default function MonthlyFeesPage() {
  return (
    <DashboardLayout>
      <MonthlyFeesContent />
    </DashboardLayout>
  )
}
