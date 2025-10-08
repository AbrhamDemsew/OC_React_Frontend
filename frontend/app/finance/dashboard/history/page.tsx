"use client"

import { DashboardLayout } from "@/components/finance/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/finance/ui/card"
import { Input } from "@/components/finance/ui/input"
import { Button } from "@/components/finance/ui/button"
import { Download } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/finance/ui/table"

const paymentHistory = [
  { id: "PAY001", date: "2025-01-08", student: "Jane Smith", type: "Tuition Fee", amount: "$2,500", method: "Card" },
  { id: "PAY002", date: "2025-01-07", student: "Mike Johnson", type: "Hostel Fee", amount: "$800", method: "Cash" },
  {
    id: "PAY003",
    date: "2025-01-06",
    student: "Sarah Williams",
    type: "Library Fee",
    amount: "$100",
    method: "Online",
  },
  { id: "PAY004", date: "2025-01-05", student: "David Lee", type: "Exam Fee", amount: "$200", method: "Bank Transfer" },
]

export default function HistoryPage() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Payment History</h1>
            <p className="text-muted-foreground">View all payment transactions</p>
          </div>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>All recorded payment transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6 flex gap-2">
              <Input placeholder="Search by receipt number, student name..." className="flex-1" />
              <Button variant="outline">Filter</Button>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Receipt No.</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Payment Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paymentHistory.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.id}</TableCell>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>{payment.student}</TableCell>
                    <TableCell>{payment.type}</TableCell>
                    <TableCell>{payment.amount}</TableCell>
                    <TableCell>{payment.method}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        View Receipt
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
