"use client"

import { DashboardLayout } from"@/components/finance/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from"@/components/finance/ui/card"
import { Input } from"@/components/finance/ui/input"
import { Button } from"@/components/finance/ui/button"
import { Search } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const students = [
  { id: "STU001", name: "John Doe", department: "Computer Science", balance: "$1,200" },
  { id: "STU002", name: "Jane Smith", department: "Engineering", balance: "$0" },
  { id: "STU003", name: "Mike Johnson", department: "Business", balance: "$500" },
  { id: "STU004", name: "Sarah Williams", department: "Arts", balance: "$800" },
]

export default function StudentsPage() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Student Search</h1>
          <p className="text-muted-foreground">Search and view student payment information</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Search Students</CardTitle>
            <CardDescription>Find students by ID, name, or department</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6 flex gap-2">
              <Input placeholder="Search by student ID or name..." className="flex-1" />
              <Button>
                <Search className="mr-2 h-4 w-4" />
                Search
              </Button>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Balance</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.id}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.department}</TableCell>
                    <TableCell>{student.balance}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        View Details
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
