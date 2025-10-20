import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, Users, FileEdit } from "lucide-react"
import type { TeacherCourse } from "@/lib/mock-data"
import Link from "next/link"

interface TeacherCourseListProps {
  courses: TeacherCourse[]
}

export function TeacherCourseList({ courses }: TeacherCourseListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Courses</CardTitle>
        <CardDescription>Courses you are currently teaching</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {courses.map((course) => (
            <div
              key={course.id}
              className="flex items-start justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold">{course.name}</h3>
                  <Badge variant="secondary">{course.code}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.schedule}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{course.room}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>
                      {course.enrolledStudents}/{course.maxCapacity} Students
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-medium">{course.credits} Credits</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Button asChild size="sm" variant="outline">
                  <Link href={`/teacher/courses/${course.id}`}>View Details</Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/teacher/courses/${course.id}/grades`}>
                    <FileEdit className="mr-2 h-4 w-4" />
                    Enter Grades
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
