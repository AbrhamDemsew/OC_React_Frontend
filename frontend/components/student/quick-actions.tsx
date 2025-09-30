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
          <Link href="/student/transcript">
            <FileText className="mr-2 h-4 w-4" />
            View Transcript
          </Link>
        </Button>
        <Button asChild variant="outline" className="w-full justify-start bg-transparent">
          <Link href="/student/grades">
            <BookOpen className="mr-2 h-4 w-4" />
            Check Grades
          </Link>
        </Button>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <Download className="mr-2 h-4 w-4" />
          Download Documents
        </Button>
      </CardContent>
    </Card>
  )
}
