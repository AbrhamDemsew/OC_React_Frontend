import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Course } from "@/lib/mock-data"

interface AcademicOverviewProps {
  history: Course[]
}

export function AcademicOverview({ history }: AcademicOverviewProps) {
  const completedCourses = history.filter((course) => course.status === "completed")

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "bg-green-500/10 text-green-700 dark:text-green-400"
    if (grade.startsWith("B")) return "bg-blue-500/10 text-blue-700 dark:text-blue-400"
    if (grade.startsWith("C")) return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
    return "bg-gray-500/10 text-gray-700 dark:text-gray-400"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Academic History</CardTitle>
        <CardDescription>Your completed courses and grades</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {completedCourses.map((course) => (
            <div key={course.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium">{course.name}</p>
                  <Badge variant="outline" className="text-xs">
                    {course.code}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Semester {course.semester}, {course.year} • {course.credits} Credits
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
  )
}
