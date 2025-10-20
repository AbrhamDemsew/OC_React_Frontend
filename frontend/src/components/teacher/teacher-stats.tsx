import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Calendar, Award } from "lucide-react"

interface TeacherStatsProps {
  courses: number
  totalStudents: number
}

export function TeacherStats({ courses, totalStudents }: TeacherStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Courses</p>
              <p className="text-3xl font-bold mt-2">{courses}</p>
            </div>
            <div className="bg-primary/10 text-primary p-3 rounded-full">
              <BookOpen className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Students</p>
              <p className="text-3xl font-bold mt-2">{totalStudents}</p>
            </div>
            <div className="bg-blue-500/10 text-blue-600 dark:text-blue-400 p-3 rounded-full">
              <Users className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Courses Taught</p>
              <p className="text-3xl font-bold mt-2">12</p>
            </div>
            <div className="bg-green-500/10 text-green-600 dark:text-green-400 p-3 rounded-full">
              <Calendar className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Lowest Attendance rate</p>
              <p className="text-3xl font-bold mt-2">95%</p>
            </div>
            <div className="bg-orange-500/10 text-orange-600 dark:text-orange-400 p-3 rounded-full">
              <Award className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card> */}
    </div>
  )
}
