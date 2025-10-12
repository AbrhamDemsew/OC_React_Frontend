"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/registration/ui/button"
import { Input } from "@/components/registration/ui/input"
import { Label } from "@/components/registration/ui/label"
import { Badge } from "@/components/registration/ui/badge"
import { Search, FileText, Download, GraduationCap } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { dataStore } from "@/lib/data-store"

export function AcademicRecords() {
  const [studentId, setStudentId] = useState("")
  const [student, setStudent] = useState<any>(null)
  const [grades, setGrades] = useState<any[]>([])
  const [activeDepartmentTab, setActiveDepartmentTab] = useState<"degree" | "tvet">("degree")
  const [tvetSubcategory, setTvetSubcategory] = useState<string>("all")
  const [degreeSubcategory, setDegreeSubcategory] = useState<string>("all")
  const [entryYearFilter, setEntryYearFilter] = useState<string>("")
  const [filteredStudents, setFilteredStudents] = useState<any[]>([])

  const handleSearch = () => {
    const foundStudent = dataStore.getStudentByStudentId(studentId)
    if (foundStudent) {
      setStudent(foundStudent)
      const studentGrades = dataStore.getGradesByStudentId(foundStudent.id)
      setGrades(studentGrades)
    } else {
      setStudent(null)
      setGrades([])
    }
  }

  const handleFilterStudents = () => {
    if (activeDepartmentTab === "degree") {
      // Degree filtering: match Management or Accounting & Finance and entry year
      const students = dataStore.getStudents().filter((s) => {
        if (s.department && s.department !== "Degree") return false

        if (degreeSubcategory && degreeSubcategory !== "all") {
          const prog = (s.program || "").toLowerCase()
          if (degreeSubcategory === "management" && !prog.includes("management")) return false
          if (
            degreeSubcategory === "accounting" &&
            !prog.includes("accounting") &&
            !prog.includes("finance") &&
            !prog.includes("accounting & finance")
          )
            return false
        }

        if (entryYearFilter && s.entryYear !== entryYearFilter) return false

        return true
      })
      setFilteredStudents(students)
      return
    }

    // TVET filtering: match tvet program subcategories and entry year
    const students = dataStore.getStudents().filter((s) => {
      // TVET students may have program names matching subcategories or department set to 'TVET'
      if (s.department && s.department !== "TVET") return false

      if (tvetSubcategory && tvetSubcategory !== "all") {
        const prog = (s.program || "").toLowerCase()
        const sub = tvetSubcategory.toLowerCase()
        if (!prog.includes(sub)) return false
      }

      if (entryYearFilter && s.entryYear !== entryYearFilter) return false

      return true
    })

    setFilteredStudents(students)
  }

  const calculateGPA = () => {
    if (grades.length === 0) return "0.00"
    const total = grades.reduce((sum, grade) => sum + grade.gradePoints, 0)
    return (total / grades.length).toFixed(2)
  }

  const getTotalCredits = () => {
    const registrations = dataStore.getRegistrationsByStudentId(student?.id || "")
    return registrations.reduce((sum, reg) => {
      const section = dataStore.getSectionById(reg.sectionId)
      const course = section ? dataStore.getCourseById(section.courseId) : null
      return sum + (course?.credits || 0)
    }, 0)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Academic Records</h2>
        <p className="text-muted-foreground">View student grades, transcripts, and academic history</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search Student
          </CardTitle>
          <CardDescription>Enter student ID to view academic records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="search" className="sr-only">
                Student ID
              </Label>
              <Input
                id="search"
                placeholder="Enter Student ID (e.g., 2024-00001)"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch}>
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Department Tabs (Degree / TVET) and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Filter Students by Department & Year
          </CardTitle>
          <CardDescription>Choose Degree or TVET, then filter by subcategory and entry year</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeDepartmentTab} onValueChange={(v) => setActiveDepartmentTab(v as any)}>
            <TabsList>
              <TabsTrigger value="degree">Degree</TabsTrigger>
              <TabsTrigger value="tvet">TVET</TabsTrigger>
            </TabsList>

            <TabsContent value="degree">
              <div className="grid gap-3 md:grid-cols-3">
                <div>
                  <Label>Degree Subcategory</Label>
                  <Select onValueChange={(v) => setDegreeSubcategory(v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="management">Management</SelectItem>
                      <SelectItem value="accounting">Accounting & Finance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="entryYearDegree">Entry Year</Label>
                  <Input id="entryYearDegree" placeholder="e.g., 2022" value={entryYearFilter} onChange={(e) => setEntryYearFilter(e.target.value)} />
                </div>
                <div className="flex items-end">
                  <Button onClick={handleFilterStudents}>Apply Filters</Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="tvet">
              <div className="grid gap-3 md:grid-cols-3">
                <div>
                  <Label>TVET Subcategory</Label>
                  <Select onValueChange={(v) => setTvetSubcategory(v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="pharmacy">Pharmacy</SelectItem>
                      <SelectItem value="marketing">Marketing & Sales</SelectItem>
                      <SelectItem value="information technology">Information Technology</SelectItem>
                      <SelectItem value="database administration">Database Administration</SelectItem>
                      <SelectItem value="building electrical installation">Building Electrical installation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="entryYearTvet">Entry Year</Label>
                  <Input id="entryYearTvet" placeholder="e.g., 2022" value={entryYearFilter} onChange={(e) => setEntryYearFilter(e.target.value)} />
                </div>
                <div className="flex items-end">
                  <Button onClick={handleFilterStudents}>Apply Filters</Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Results list */}
          <div className="mt-4">
            {filteredStudents.length > 0 ? (
              <div className="space-y-2">
                {filteredStudents.map((fs) => (
                  <div
                    key={fs.id}
                    className="flex items-center justify-between p-3 border rounded hover:bg-muted cursor-pointer"
                    onClick={() => {
                      setStudent(fs)
                      const studentGrades = dataStore.getGradesByStudentId(fs.id)
                      setGrades(studentGrades)
                    }}
                  >
                    <div>
                      <div className="font-medium">{fs.firstName} {fs.lastName}</div>
                      <div className="text-sm text-muted-foreground">{fs.studentId} — {fs.program}</div>
                    </div>
                    <div className="text-sm text-muted-foreground">{fs.entryYear || 'N/A'}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">No students match the filters</div>
            )}
          </div>
        </CardContent>
      </Card>

      {student && (
        <>
          {/* Student Profile */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                Student Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-6">
                <img
                  src={student.photoUrl || "/placeholder.svg"}
                  alt={`${student.firstName} ${student.lastName}`}
                  className="h-24 w-24 rounded-lg object-cover border-2 border-border"
                />
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">
                        {student.firstName} {student.lastName}
                      </h3>
                      <p className="text-sm text-muted-foreground">{student.studentId}</p>
                    </div>
                    <Badge variant={student.status === "active" ? "default" : "secondary"}>{student.status}</Badge>
                  </div>
                  <div className="grid gap-2 md:grid-cols-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Program:</span>{" "}
                      <span className="text-foreground font-medium">{student.program}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Year Level:</span>{" "}
                      <span className="text-foreground font-medium">{student.yearLevel}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Email:</span>{" "}
                      <span className="text-foreground font-medium">{student.email}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Phone:</span>{" "}
                      <span className="text-foreground font-medium">{student.phone || "N/A"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Academic Summary */}
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">GPA</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{calculateGPA()}</div>
                <p className="text-xs text-muted-foreground mt-1">Grade Point Average</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Total Credits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{getTotalCredits()}</div>
                <p className="text-xs text-muted-foreground mt-1">Credits Earned</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Courses Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{grades.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Total Courses</p>
              </CardContent>
            </Card>
          </div>

          {/* Grades Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Grade History
                  </CardTitle>
                  <CardDescription>Complete academic record</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download Transcript
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {grades.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Course</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Semester</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Grade</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Grade Points</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {grades.map((grade) => {
                        const section = dataStore.getSectionById(grade.sectionId)
                        const course = section ? dataStore.getCourseById(section.courseId) : null
                        return (
                          <tr key={grade.id} className="border-b border-border">
                            <td className="py-3 px-4">
                              <div className="font-medium text-foreground">{course?.courseName}</div>
                              <div className="text-sm text-muted-foreground">{course?.courseCode}</div>
                            </td>
                            <td className="py-3 px-4 text-sm text-foreground">
                              {grade.semester} {grade.year}
                            </td>
                            <td className="py-3 px-4">
                              <Badge variant="outline">{grade.grade}</Badge>
                            </td>
                            <td className="py-3 px-4 text-sm text-foreground">{grade.gradePoints.toFixed(1)}</td>
                            <td className="py-3 px-4 text-sm text-muted-foreground">{grade.remarks}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">No grades recorded yet</div>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {!student && studentId && (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No student found with ID: {studentId}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
