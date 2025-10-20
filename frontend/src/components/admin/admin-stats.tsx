import { Card, CardContent } from "@/components/ui/card"
import { Users, UserPlus, BookOpen, Briefcase } from "lucide-react"
import type { EnrollmentStats } from "@/lib/mock-data"

interface AdminStatsProps {
  stats: EnrollmentStats
  totalCourses: number
  totalStaff: number
}

export function AdminStats({ stats, totalCourses, totalStaff }: AdminStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Students</p>
              <p className="text-3xl font-bold mt-2">{stats.totalStudents}</p>
              <p className="text-xs text-muted-foreground mt-1">{stats.activeStudents} active</p>
            </div>
            <div className="bg-primary/10 text-primary p-3 rounded-full">
              <Users className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">New Enrollments</p>
              <p className="text-3xl font-bold mt-2">{stats.newEnrollments}</p>
              <p className="text-xs text-muted-foreground mt-1">This semester</p>
            </div>
            <div className="bg-blue-500/10 text-blue-600 dark:text-blue-400 p-3 rounded-full">
              <UserPlus className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Courses</p>
              <p className="text-3xl font-bold mt-2">{totalCourses}</p>
              <p className="text-xs text-muted-foreground mt-1">This semester</p>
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
              <p className="text-sm font-medium text-muted-foreground">Staff Members</p>
              <p className="text-3xl font-bold mt-2">{totalStaff}</p>
              <p className="text-xs text-muted-foreground mt-1">Active faculty</p>
            </div>
            <div className="bg-orange-500/10 text-orange-600 dark:text-orange-400 p-3 rounded-full">
              <Briefcase className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
