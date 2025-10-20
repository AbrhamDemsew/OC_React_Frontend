import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, User } from "lucide-react"
import type { Course } from "@/lib/mock-data"

interface CurrentCoursesProps {
  courses: Course[]
}

export function CurrentCourses({ courses }: CurrentCoursesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Courses</CardTitle>
        <CardDescription>Your enrolled courses for this semester</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {courses.map((course) => (
            <div
              key={course.id}
              className="flex items-start justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">{course.name}</h3>
                  <Badge variant="secondary">{course.code}</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>{course.instructor}</span>
                  </div>
                  {course.schedule && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.schedule}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{course.credits} Credits</p>
                <Badge variant="outline" className="mt-2">
                  In Progress
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
