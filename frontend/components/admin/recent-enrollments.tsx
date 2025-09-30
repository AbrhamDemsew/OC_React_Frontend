import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export function RecentEnrollments() {
  const recentEnrollments = [
    {
      id: 1,
      name: "Abebe Kebede",
      studentId: "OC/2024/001",
      program: "Computer Science",
      date: "2 hours ago",
      image: "/diverse-student-profiles.png",
    },
    {
      id: 2,
      name: "Tigist Alemayehu",
      studentId: "OC/2024/015",
      program: "Computer Science",
      date: "5 hours ago",
      image: "/diverse-female-student.png",
    },
    {
      id: 3,
      name: "Dawit Haile",
      studentId: "OC/2024/023",
      program: "Computer Science",
      date: "1 day ago",
      image: "/male-student-studying.png",
    },
    {
      id: 4,
      name: "Sara Mohammed",
      studentId: "OC/2024/032",
      program: "Computer Science",
      date: "2 days ago",
      image: "/female-student-hijab.jpg",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Enrollments</CardTitle>
        <CardDescription>Latest student registrations</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentEnrollments.map((enrollment) => (
            <div key={enrollment.id} className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={enrollment.image || "/placeholder.svg"} alt={enrollment.name} />
                <AvatarFallback>
                  {enrollment.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">{enrollment.name}</p>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {enrollment.studentId}
                  </Badge>
                  <p className="text-xs text-muted-foreground">{enrollment.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
