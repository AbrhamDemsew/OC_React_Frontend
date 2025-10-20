"use client"

import { DashboardLayout } from "@/components/finance/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/finance/ui/card"
import { Label } from "@/components/finance/ui/label"
import { Input } from "@/components/finance/ui/input"
import { Button } from "@/components/finance/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/finance/ui/table"

const feeStructure = [
  { type: "Tuition Fee", amount: "$2,500", frequency: "Semester" },
  { type: "Hostel Fee", amount: "$800", frequency: "Semester" },
  { type: "Library Fee", amount: "$100", frequency: "Annual" },
  { type: "Exam Fee", amount: "$200", frequency: "Per Exam" },
]

export default function FeeSettingsPage() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Fee Settings</h1>
          <p className="text-muted-foreground">Manage fee structure and payment settings</p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Current Fee Structure</CardTitle>
            <CardDescription>View and edit fee amounts</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fee Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Frequency</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {feeStructure.map((fee) => (
                  <TableRow key={fee.type}>
                    <TableCell className="font-medium">{fee.type}</TableCell>
                    <TableCell>{fee.amount}</TableCell>
                    <TableCell>{fee.frequency}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Add New Fee Type</CardTitle>
            <CardDescription>Create a new fee category</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="feeType">Fee Type</Label>
                  <Input id="feeType" placeholder="Enter fee type" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="feeAmount">Amount</Label>
                  <Input id="feeAmount" type="number" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="frequency">Frequency</Label>
                  <Input id="frequency" placeholder="e.g., Semester, Annual" />
                </div>
              </div>
              <Button type="submit">Add Fee Type</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
