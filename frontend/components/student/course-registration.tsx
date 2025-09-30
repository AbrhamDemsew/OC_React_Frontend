"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, User, BookOpen, CheckCircle, Plus, X } from "lucide-react"
import type { Course } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"

interface CourseRegistrationProps {
  availableCourses: Course[]
  enrolledCourses: Course[]
}

export function CourseRegistration({ availableCourses, enrolledCourses }: CourseRegistrationProps) {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([])
  const { toast } = useToast()

  const handleAddCourse = (courseId: string) => {
    setSelectedCourses((prev) => [...prev, courseId])
    toast({
      title: "Course Added",
      description: "Course has been added to your registration cart.",
    })
  }

  const handleRemoveCourse = (courseId: string) => {
    setSelectedCourses((prev) => prev.filter((id) => id !== courseId))
    toast({
      title: "Course Removed",
      description: "Course has been removed from your registration cart.",
    })
  }

  const handleSubmitRegistration = () => {
    if (selectedCourses.length === 0) {
      toast({
        title: "No Courses Selected",
        description: "Please select at least one course to register.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Registration Submitted",
      description: `Successfully registered for ${selectedCourses.length} course(s).`,
    })
    setSelectedCourses([])
  }

  const totalCredits = selectedCourses.reduce((sum, courseId) => {
    const course = availableCourses.find((c) => c.id === courseId)
    return sum + (course?.credits || 0)
  }, 0)

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Tabs defaultValue="available" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="available">Available Courses</TabsTrigger>
            <TabsTrigger value="enrolled">Currently Enrolled</TabsTrigger>
          </TabsList>

          <TabsContent value="available" className="mt-6">
            <div className="space-y-4">
              {availableCourses.map((course) => {
                const isSelected = selectedCourses.includes(course.id)
                return (
                  <Card key={course.id} className={isSelected ? "border-primary" : ""}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-lg font-semibold">{course.name}</h3>
                            <Badge variant="secondary">{course.code}</Badge>
                            {isSelected && (
                              <Badge className="bg-primary">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Selected
                              </Badge>
                            )}
                          </div>
                          <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground mt-3">
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4" />
                              <span>{course.instructor}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span>{course.schedule}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <BookOpen className="h-4 w-4" />
                              <span>{course.credits} Credits</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">
                                Semester {course.semester}, {course.year}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div>
                          {isSelected ? (
                            <Button variant="outline" size="sm" onClick={() => handleRemoveCourse(course.id)}>
                              <X className="h-4 w-4 mr-2" />
                              Remove
                            </Button>
                          ) : (
                            <Button size="sm" onClick={() => handleAddCourse(course.id)}>
                              <Plus className="h-4 w-4 mr-2" />
                              Add
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="enrolled" className="mt-6">
            <div className="space-y-4">
              {enrolledCourses.map((course) => (
                <Card key={course.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold">{course.name}</h3>
                          <Badge variant="secondary">{course.code}</Badge>
                          <Badge variant="outline">Enrolled</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground mt-3">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>{course.instructor}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{course.schedule}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <BookOpen className="h-4 w-4" />
                            <span>{course.credits} Credits</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <div>
        <Card className="sticky top-4">
          <CardHeader>
            <CardTitle>Registration Summary</CardTitle>
            <CardDescription>Review your course selection</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Selected Courses:</span>
                <span className="font-medium">{selectedCourses.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Credits:</span>
                <span className="font-medium">{totalCredits}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Currently Enrolled:</span>
                <span className="font-medium">{enrolledCourses.length} courses</span>
              </div>
            </div>

            {selectedCourses.length > 0 && (
              <div className="pt-4 border-t">
                <h4 className="font-medium mb-3 text-sm">Selected Courses:</h4>
                <div className="space-y-2">
                  {selectedCourses.map((courseId) => {
                    const course = availableCourses.find((c) => c.id === courseId)
                    if (!course) return null
                    return (
                      <div key={courseId} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{course.code}</span>
                        <span className="font-medium">{course.credits} cr</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            <Button className="w-full" onClick={handleSubmitRegistration} disabled={selectedCourses.length === 0}>
              Submit Registration
            </Button>

            <div className="pt-4 border-t">
              <h4 className="font-medium mb-2 text-sm">Registration Guidelines:</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Maximum 18 credits per semester</li>
                <li>• Check course prerequisites</li>
                <li>• Avoid schedule conflicts</li>
                <li>• Registration deadline: Jan 15, 2025</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
