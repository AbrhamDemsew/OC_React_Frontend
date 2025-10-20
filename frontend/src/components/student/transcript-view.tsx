import { Card, CardContent, CardHeader } from "@/components/ui/card"
import type { StudentProfile, Course } from "@/lib/mock-data"

interface TranscriptViewProps {
  profile: StudentProfile
  history: Course[]
}

export function TranscriptView({ profile, history }: TranscriptViewProps) {
  const completedCourses = history.filter((course) => course.status === "completed")

  // Group courses by year and semester
  const groupedCourses = completedCourses.reduce(
    (acc, course) => {
      const key = `${course.year}-${course.semester}`
      if (!acc[key]) {
        acc[key] = []
      }
      acc[key].push(course)
      return acc
    },
    {} as Record<string, Course[]>,
  )

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader className="border-b bg-muted/50">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold">Oromia College</h2>
          <p className="text-sm text-muted-foreground">Official Academic Transcript</p>
        </div>
      </CardHeader>

      <CardContent className="p-8">
        {/* Student Information */}
        <div className="mb-8 pb-6 border-b">
          <h3 className="font-semibold mb-4">Student Information</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Name:</p>
              <p className="font-medium">{profile.name}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Student ID:</p>
              <p className="font-medium">{profile.studentId}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Program:</p>
              <p className="font-medium">{profile.program}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Department:</p>
              <p className="font-medium">{profile.department}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Enrollment Date:</p>
              <p className="font-medium">{profile.enrollmentDate}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Year of Study:</p>
              <p className="font-medium">Year {profile.yearOfStudy}</p>
            </div>
          </div>
        </div>

        {/* Academic Record by Semester */}
        <div className="space-y-8">
          {Object.entries(groupedCourses)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([key, courses]) => {
              const [year, semester] = key.split("-")
              const semesterGPA = courses.reduce((sum, c) => sum + (c.gradePoint || 0), 0) / courses.length
              const semesterCredits = courses.reduce((sum, c) => sum + c.credits, 0)

              return (
                <div key={key} className="pb-6 border-b last:border-0">
                  <h3 className="font-semibold mb-4">
                    Academic Year {year} - Semester {semester}
                  </h3>

                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 font-medium">Course Code</th>
                        <th className="text-left py-2 font-medium">Course Title</th>
                        <th className="text-center py-2 font-medium">Credits</th>
                        <th className="text-center py-2 font-medium">Grade</th>
                        <th className="text-center py-2 font-medium">Grade Point</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.map((course) => (
                        <tr key={course.id} className="border-b">
                          <td className="py-2">{course.code}</td>
                          <td className="py-2">{course.name}</td>
                          <td className="text-center py-2">{course.credits}</td>
                          <td className="text-center py-2 font-medium">{course.grade}</td>
                          <td className="text-center py-2">{course.gradePoint?.toFixed(1)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="flex justify-end gap-8 mt-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Semester Credits: </span>
                      <span className="font-medium">{semesterCredits}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Semester GPA: </span>
                      <span className="font-medium">{semesterGPA.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )
            })}
        </div>

        {/* Summary */}
        <div className="mt-8 pt-6 border-t bg-muted/30 p-6 rounded-lg">
          <h3 className="font-semibold mb-4">Academic Summary</h3>
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Cumulative GPA</p>
              <p className="text-2xl font-bold">{profile.gpa.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Credits Earned</p>
              <p className="text-2xl font-bold">{profile.totalCredits}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Courses Completed</p>
              <p className="text-2xl font-bold">{completedCourses.length}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t text-center text-xs text-muted-foreground">
          <p>This is an official transcript issued by Oromia College</p>
          <p className="mt-1">Generated on {new Date().toLocaleDateString()}</p>
        </div>
      </CardContent>
    </Card>
  )
}
