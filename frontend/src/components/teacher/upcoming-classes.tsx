import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin } from "lucide-react"
import type { TeacherCourse } from "@/lib/mock-data"

interface UpcomingClassesProps {
  courses: TeacherCourse[]
}

export function UpcomingClasses({ courses }: UpcomingClassesProps) {
  // Mock upcoming classes for this week
  const upcomingClasses = [
    { ...courses[0], day: "Monday", time: "10:00 AM" },
    { ...courses[1], day: "Tuesday", time: "2:00 PM" },
    { ...courses[0], day: "Wednesday", time: "10:00 AM" },
    { ...courses[1], day: "Thursday", time: "2:00 PM" },
    { ...courses[2], day: "Friday", time: "8:00 AM" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Classes</CardTitle>
        <CardDescription>Your schedule for this week</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {upcomingClasses.map((classItem, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-medium">{classItem.name}</p>
                  <Badge variant="outline" className="text-xs">
                    {classItem.code}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{classItem.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>{classItem.room}</span>
                  </div>
                </div>
              </div>
              <Badge>{classItem.day}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
