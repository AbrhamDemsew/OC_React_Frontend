import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { StudentProfile, Course } from "@/lib/mock-data"

interface GradesViewProps {
  profile: StudentProfile
  history: Course[]
}

export function GradesView({ profile, history }: GradesViewProps) {
  const completedCourses = history.filter((course) => course.status === "completed")
  const inProgressCourses = history.filter((course) => course.status === "in-progress")

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20"
    if (grade.startsWith("B")) return "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20"
    if (grade.startsWith("C")) return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20"
    return "bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20"
  }

  // Group courses by year and semester
  const groupedCourses = completedCourses.reduce(
    (acc, course) => {
      const key = `${course.year}-${course.semester}`
      if (!acc[key]) {
        acc[key] = []
      }
      acc[key].push(course)
      return acc
    },
    {} as Record<string, Course[]>,
  )

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Academic Summary</CardTitle>
          <CardDescription>Your overall academic performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Cumulative GPA</p>
              <p className="text-3xl font-bold">{profile.gpa.toFixed(2)}</p>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Total Credits Earned</p>
              <p className="text-3xl font-bold">{profile.totalCredits}</p>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Courses Completed</p>
              <p className="text-3xl font-bold">{completedCourses.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Grades</TabsTrigger>
          <TabsTrigger value="current">Current Semester</TabsTrigger>
          <TabsTrigger value="by-semester">By Semester</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>All Completed Courses</CardTitle>
              <CardDescription>Complete grade history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {completedCourses.map((course) => (
                  <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{course.name}</h3>
                        <Badge variant="outline">{course.code}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Semester {course.semester}, {course.year} • {course.credits} Credits • {course.instructor}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge className={getGradeColor(course.grade || "")}>{course.grade}</Badge>
                      <p className="text-xs text-muted-foreground mt-1">{course.gradePoint?.toFixed(1)} GP</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="current" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Current Semester Courses</CardTitle>
              <CardDescription>Courses in progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {inProgressCourses.map((course) => (
                  <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{course.name}</h3>
                        <Badge variant="outline">{course.code}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {course.credits} Credits • {course.instructor} • {course.schedule}
                      </p>
                    </div>
                    <Badge variant="secondary">In Progress</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="by-semester" className="mt-6">
          <div className="space-y-6">
            {Object.entries(groupedCourses)
              .sort(([a], [b]) => b.localeCompare(a))
              .map(([key, courses]) => {
                const [year, semester] = key.split("-")
                const semesterGPA = courses.reduce((sum, c) => sum + (c.gradePoint || 0), 0) / courses.length
                const semesterCredits = courses.reduce((sum, c) => sum + c.credits, 0)

                return (
                  <Card key={key}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>
                            Semester {semester}, {year}
                          </CardTitle>
                          <CardDescription>{courses.length} courses completed</CardDescription>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Semester GPA</p>
                          <p className="text-2xl font-bold">{semesterGPA.toFixed(2)}</p>
                          <p className="text-xs text-muted-foreground">{semesterCredits} credits</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {courses.map((course) => (
                          <div key={course.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <p className="font-medium">{course.name}</p>
                                <Badge variant="outline" className="text-xs">
                                  {course.code}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground mt-1">{course.credits} Credits</p>
                            </div>
                            <div className="text-right">
                              <Badge className={getGradeColor(course.grade || "")}>{course.grade}</Badge>
                              <p className="text-xs text-muted-foreground mt-1">{course.gradePoint?.toFixed(1)} GP</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
