"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { StudentHeader } from "@/components/student/student-header"
import { HeaderActions } from "@/components/student/header-actions"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockStudentProfile, mockAcademicHistory } from "@/lib/mock-data"
import { BookOpen, Calendar, Clock, Search, User } from "lucide-react"

export default function CurriculumPage() {
  // 8 semesters, 5 courses per semester
  const curriculum = [
    {
      year: 1,
      semester: 1,
      courses: [
        { code: "CS101", title: "Introduction to Programming", credits: 3 },
        { code: "MATH101", title: "Calculus I", credits: 3 },
        { code: "ENG101", title: "Academic English", credits: 2 },
        { code: "PHY101", title: "General Physics I", credits: 3 },
        { code: "CIV101", title: "Civics & Ethics", credits: 2 },
      ],
    },
    {
      year: 1,
      semester: 2,
      courses: [
        { code: "CS102", title: "Fundamentals of Computing", credits: 3, prerequisite: "CS101" },
        { code: "MATH102", title: "Calculus II", credits: 3, prerequisite: "MATH101" },
        { code: "ENG102", title: "Communicative English", credits: 2, prerequisite: "ENG101" },
        { code: "PHY102", title: "General Physics II", credits: 3, prerequisite: "PHY101" },
        { code: "CHEM101", title: "General Chemistry", credits: 3 },
      ],
    },
    {
      year: 2,
      semester: 1,
      courses: [
        { code: "CS201", title: "Data Structures", credits: 3, prerequisite: "CS102" },
        { code: "MATH201", title: "Linear Algebra", credits: 3 },
        { code: "STAT201", title: "Statistics I", credits: 3 },
        { code: "PHY201", title: "Modern Physics", credits: 3, prerequisite: "PHY102" },
        { code: "ENG201", title: "Technical Writing", credits: 2, prerequisite: "ENG102" },
      ],
    },
    {
      year: 2,
      semester: 2,
      courses: [
        { code: "CS202", title: "Algorithms", credits: 3, prerequisite: "CS201" },
        { code: "MATH202", title: "Discrete Mathematics", credits: 3 },
        { code: "STAT202", title: "Statistics II", credits: 3, prerequisite: "STAT201" },
        { code: "PHY202", title: "Electromagnetism", credits: 3 },
        { code: "ENG202", title: "Advanced English", credits: 2, prerequisite: "ENG201" },
      ],
    },
    {
      year: 3,
      semester: 1,
      courses: [
        { code: "CS301", title: "Database Systems", credits: 3, prerequisite: "CS202" },
        { code: "MATH301", title: "Numerical Methods", credits: 3, prerequisite: "MATH202" },
        { code: "STAT301", title: "Probability Theory", credits: 3, prerequisite: "STAT202" },
        { code: "PHY301", title: "Quantum Physics", credits: 3 },
        { code: "ENG301", title: "Business Communication", credits: 2 },
      ],
    },
    {
      year: 3,
      semester: 2,
      courses: [
        { code: "CS302", title: "Operating Systems", credits: 3, prerequisite: "CS301" },
        { code: "MATH302", title: "Complex Analysis", credits: 3, prerequisite: "MATH301" },
        { code: "STAT302", title: "Inferential Statistics", credits: 3, prerequisite: "STAT301" },
        { code: "PHY302", title: "Thermodynamics", credits: 3 },
        { code: "ENG302", title: "Presentation Skills", credits: 2 },
      ],
    },
    {
      year: 4,
      semester: 1,
      courses: [
        { code: "CS401", title: "Software Engineering", credits: 3, prerequisite: "CS302" },
        { code: "CS402", title: "Computer Networks", credits: 3, prerequisite: "CS302" },
        { code: "CS403", title: "Web Technologies", credits: 3, prerequisite: "CS302" },
        { code: "CS404", title: "Mobile App Development", credits: 3, prerequisite: "CS302" },
        { code: "CS405", title: "AI Fundamentals", credits: 3 },
      ],
    },
    {
      year: 4,
      semester: 2,
      courses: [
        { code: "CS406", title: "Cloud Computing", credits: 3, prerequisite: "CS401" },
        { code: "CS407", title: "Cybersecurity", credits: 3, prerequisite: "CS402" },
        { code: "CS408", title: "Capstone Project", credits: 3, prerequisite: "CS403" },
        { code: "CS409", title: "Big Data Analytics", credits: 3 },
        { code: "CS410", title: "Professional Ethics", credits: 2 },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold">Curriculum Courses</h1>
          <HeaderActions
            imagePreview={mockStudentProfile.profileImage}
            profile={mockStudentProfile}
            firstName={mockStudentProfile.name.split(" ")[0]}
            lastName={mockStudentProfile.name.split(" ")[1]}
          />
        </div>
        <p className="text-muted-foreground mb-8">Below is the curriculum for all 4 years (8 semesters). Each semester contains 5 courses.</p>
        <div className="space-y-10">
          {curriculum.map((sem, idx) => (
            <div key={idx} className="border rounded-xl bg-background shadow-sm">
              <div className="bg-[#16b3ac] rounded-t-xl px-6 py-3 flex items-center">
                <Calendar className="h-5 w-5 text-white mr-2" />
                <span className="text-white font-semibold text-lg">Year {sem.year} - Semester {sem.semester}</span>
              </div>
              <div className="p-6 overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b">
                      <th className="py-3 px-2 font-semibold">Course Code</th>
                      <th className="py-3 px-2 font-semibold">Course Title</th>
                      <th className="py-3 px-2 font-semibold">Credits</th>
                      <th className="py-3 px-2 font-semibold">Prerequisite</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sem.courses.map((course, i) => (
                      <tr key={course.code} className="border-b">
                        <td className="py-3 px-2 whitespace-nowrap">{course.code}</td>
                        <td className="py-3 px-2 whitespace-nowrap">{course.title}</td>
                        <td className="py-3 px-2 whitespace-nowrap">{course.credits}</td>
                        <td className="py-3 px-2 whitespace-nowrap">{course.prerequisite ?? ""}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
