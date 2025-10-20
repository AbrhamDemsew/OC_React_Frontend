import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, FileText, Users, AlertCircle } from "lucide-react"

export function RecentActivity() {
  const activities = [
    {
      id: 1,
      type: "grade",
      message: "Grades submitted for CS301 Midterm",
      time: "2 hours ago",
      icon: CheckCircle,
      color: "text-green-600 dark:text-green-400",
    },
    {
      id: 2,
      type: "assignment",
      message: "New assignment posted in CS102",
      time: "5 hours ago",
      icon: FileText,
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      id: 3,
      type: "attendance",
      message: "Attendance recorded for CS101",
      time: "1 day ago",
      icon: Users,
      color: "text-orange-600 dark:text-orange-400",
    },
    {
      id: 4,
      type: "alert",
      message: "3 students below passing grade",
      time: "2 days ago",
      icon: AlertCircle,
      color: "text-red-600 dark:text-red-400",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Your latest actions and updates</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = activity.icon
            return (
              <div key={activity.id} className="flex items-start gap-3">
                <div className={`mt-0.5 ${activity.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">{activity.message}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
