import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UserPlus, BookOpen, FileText, Calendar, Settings, BarChart } from "lucide-react"

export function QuickAdminActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Common administrative tasks</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <UserPlus className="mr-2 h-4 w-4" />
          Register New Student
        </Button>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <BookOpen className="mr-2 h-4 w-4" />
          Create New Course
        </Button>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <Calendar className="mr-2 h-4 w-4" />
          Manage Academic Calendar
        </Button>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <FileText className="mr-2 h-4 w-4" />
          Generate Reports
        </Button>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <BarChart className="mr-2 h-4 w-4" />
          View Analytics
        </Button>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <Settings className="mr-2 h-4 w-4" />
          System Settings
        </Button>
      </CardContent>
    </Card>
  )
}
