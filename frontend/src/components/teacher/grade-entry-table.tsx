"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Save } from "lucide-react"
import type { TeacherCourse, StudentRecord } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"

interface GradeEntryTableProps {
  course: TeacherCourse
  students: StudentRecord[]
}

export function GradeEntryTable({ course, students }: GradeEntryTableProps) {
  const [grades, setGrades] = useState<Record<string, StudentRecord>>(
    students.reduce(
      (acc, student) => ({
        ...acc,
        [student.id]: student,
      }),
      {},
    ),
  )
  const { toast } = useToast()

  const handleGradeChange = (studentId: string, field: keyof StudentRecord, value: string) => {
    setGrades((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: value,
      },
    }))
  }

  const handleSave = () => {
    toast({
      title: "Grades Saved",
      description: "Student grades have been successfully updated.",
    })
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between ">
          <div>
            <CardTitle>Student Grades</CardTitle>
            <CardDescription>Enter and manage grades for enrolled students</CardDescription>
          </div>
          <div className="flex gap-4">
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Grades
          </Button>
          <Button>
            edit structure
          </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-3 font-medium">Student</th>
                <th className="text-left p-3 font-medium">Student ID</th>
                <th className="text-center p-3 font-medium">Attendance %</th>
                <th className="text-center p-3 font-medium">Midterm</th>
                <th className="text-center p-3 font-medium">Final</th>
                <th className="text-center p-3 font-medium">Overall</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-b hover:bg-accent/50">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={student.profileImage || "/placeholder.svg"} alt={student.name} />
                        <AvatarFallback>
                          {student.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{student.name}</span>
                    </div>
                  </td>
                  <td className="p-3">
                    <Badge variant="outline">{student.studentId}</Badge>
                  </td>
                  <td className="p-3">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={grades[student.id]?.attendance || ""}
                      onChange={(e) => handleGradeChange(student.id, "attendance", e.target.value)}
                      className="w-20 text-center mx-auto"
                    />
                  </td>
                  <td className="p-3">
                    <Input
                      type="text"
                      value={grades[student.id]?.midtermGrade || ""}
                      onChange={(e) => handleGradeChange(student.id, "midtermGrade", e.target.value)}
                      className="w-16 text-center mx-auto"
                      placeholder="A-F"
                    />
                  </td>
                  <td className="p-3">
                    <Input
                      type="text"
                      value={grades[student.id]?.finalGrade || ""}
                      onChange={(e) => handleGradeChange(student.id, "finalGrade", e.target.value)}
                      className="w-16 text-center mx-auto"
                      placeholder="A-F"
                    />
                  </td>
                  <td className="p-3">
                    <Input
                      type="text"
                      value={grades[student.id]?.overallGrade || ""}
                      onChange={(e) => handleGradeChange(student.id, "overallGrade", e.target.value)}
                      className="w-16 text-center mx-auto"
                      placeholder="A-F"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
