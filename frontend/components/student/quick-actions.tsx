import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Calendar, BookOpen, Download } from "lucide-react"
import Link from "next/link"

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Common tasks and resources</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button asChild variant="outline" className="w-full justify-start bg-transparent">
          <Link href="/student/registration">
            <Calendar className="mr-2 h-4 w-4" />
            Register for Courses
          </Link>
        </Button>
        <Button asChild variant="outline" className="w-full justify-start bg-transparent">
          <Link href="/student/academic">
            <FileText className="mr-2 h-4 w-4" />
            View Transcript
          </Link>
        </Button>
        <Button asChild variant="outline" className="w-full justify-start bg-transparent">
          <Link href="/student/academic?tab=grade">
            <BookOpen className="mr-2 h-4 w-4" />
            Check Grades
          </Link>
        </Button>
        <Button asChild variant="outline" className="w-full justify-start bg-transparent">
          <Link href="/student/academic?tab=attendance">
            <FileText className="mr-2 h-4 w-4" />
            View Attendance
          </Link>
        </Button>
        <Button asChild variant="outline" className="w-full justify-start bg-transparent">
          <Link href="/student/documents">
            <Download className="mr-2 h-4 w-4" />
            Download Documents
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
