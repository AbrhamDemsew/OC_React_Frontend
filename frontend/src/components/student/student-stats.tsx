import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Award, TrendingUp, Calendar } from "lucide-react"
import type { StudentProfile } from "@/lib/mock-data"

interface StudentStatsProps {
  profile: StudentProfile
  currentCourses: number
}

export function StudentStats({ profile, currentCourses }: StudentStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Current GPA</p>
              <p className="text-3xl font-bold mt-2">{profile.gpa.toFixed(2)}</p>
            </div>
            <div className="bg-primary/10 text-primary p-3 rounded-full">
              <Award className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Credits</p>
              <p className="text-3xl font-bold mt-2">{profile.totalCredits}</p>
            </div>
            <div className="bg-blue-500/10 text-blue-600 dark:text-blue-400 p-3 rounded-full">
              <TrendingUp className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Current Courses</p>
              <p className="text-3xl font-bold mt-2">{currentCourses}</p>
            </div>
            <div className="bg-green-500/10 text-green-600 dark:text-green-400 p-3 rounded-full">
              <BookOpen className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Year of Study</p>
              <p className="text-3xl font-bold mt-2">{profile.yearOfStudy}</p>
            </div>
            <div className="bg-orange-500/10 text-orange-600 dark:text-orange-400 p-3 rounded-full">
              <Calendar className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
