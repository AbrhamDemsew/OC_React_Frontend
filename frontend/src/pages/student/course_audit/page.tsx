"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import { StudentHeader } from "@/components/student/student-header"
import { TranscriptView } from "@/components/student/transcript-view"
import { mockStudentProfile, mockAcademicHistory } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download } from "lucide-react"
import Link from "next/link"

import { Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { HeaderActions } from "@/components/student/header-actions";

const courses = [
  { code: "CS202", title: "Algorithms", credit: 3, prerequisite: "CS201", status: "Passed" },
  { code: "MATH202", title: "Discrete Mathematics", credit: 3, prerequisite: "MATH201", status: "Passed" },
  { code: "STAT202", title: "Statistics II", credit: 3, prerequisite: "STAT201", status: "Passed" },
  { code: "PHY202", title: "Electromagnetism", credit: 3, prerequisite: "PHY201", status: "Passed" },
  { code: "ENG202", title: "Advanced English", credit: 2, prerequisite: "ENG201", status: "Passed" },
  { code: "CS203", title: "Object-Oriented Programming", credit: 3, prerequisite: "CS202", status: "Passed" },
  { code: "CS204", title: "Computer Architecture", credit: 3, prerequisite: "CS202", status: "Passed" },
  { code: "CS205", title: "Software Design", credit: 3, prerequisite: "CS202", status: "Passed" },
  { code: "CS206", title: "Web Development I", credit: 3, prerequisite: "CS202", status: "Passed" },
  { code: "CS207", title: "Mobile Computing", credit: 3, prerequisite: "CS202", status: "Not Passed" },
  { code: "CS208", title: "Database Fundamentals", credit: 3, prerequisite: "CS202", status: "Passed" },
  { code: "CS209", title: "Operating Systems", credit: 3, prerequisite: "CS202", status: "Not Passed" },
  { code: "CS210", title: "Networks I", credit: 3, prerequisite: "CS202", status: "Passed" },
  { code: "CS211", title: "Human-Computer Interaction", credit: 2, prerequisite: "CS202", status: "Passed" },
  { code: "CS212", title: "Digital Logic Design", credit: 3, prerequisite: "CS202", status: "Passed" },
  { code: "CS213", title: "Data Communication", credit: 3, prerequisite: "CS202", status: "Not Passed" },
  { code: "CS214", title: "Information Security", credit: 3, prerequisite: "CS202", status: "Passed" },
  { code: "CS215", title: "Artificial Intelligence", credit: 3, prerequisite: "CS202", status: "Not Passed" },
  { code: "CS216", title: "Cloud Computing", credit: 3, prerequisite: "CS202", status: "Not Passed" },
  { code: "CS217", title: "Professional Ethics", credit: 2, prerequisite: "", status: "Passed" },
];

export default function CourseAuditPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold">Course Audit</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Badge variant="default">2nd Year</Badge>
              <Badge variant="secondary">2nd Semester</Badge>
            </div>
            <HeaderActions
              imagePreview={mockStudentProfile.profileImage}
              profile={mockStudentProfile}
              firstName={mockStudentProfile.name.split(" ")[0]}
              lastName={mockStudentProfile.name.split(" ")[1]}
            />
          </div>
        </div>
        <p className="text-muted-foreground mb-8">Review your course completion status for 2nd year, 2nd semester.</p>
        <div className="border rounded-xl bg-background shadow-sm">
          <div className="bg-[#16b3ac] rounded-t-xl px-6 py-3 flex items-center">
            <Calendar className="h-5 w-5 text-white mr-2" />
            <span className="text-white font-semibold text-lg">Course Audit - 2nd Year, 2nd Semester</span>
          </div>
          <div className="p-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-3 px-2 font-semibold">Course Code</th>
                  <th className="py-3 px-2 font-semibold">Course Title</th>
                  <th className="py-3 px-2 font-semibold">Credit</th>
                  <th className="py-3 px-2 font-semibold">Prerequisite</th>
                  <th className="py-3 px-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course, i) => (
                  <tr key={course.code} className="border-b">
                    <td className="py-3 px-2 whitespace-nowrap">{course.code}</td>
                    <td className="py-3 px-2 whitespace-nowrap">{course.title}</td>
                    <td className="py-3 px-2 whitespace-nowrap">{course.credit}</td>
                    <td className="py-3 px-2 whitespace-nowrap">{course.prerequisite || ""}</td>
                    <td className="py-3 px-2 whitespace-nowrap">
                      <Badge variant={course.status === "Passed" ? "success" : "destructive"}>
                        {course.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
  const TABS = [
    { key: "transcript", label: "Transcript" },
    { key: "gpa", label: "GPA Summary" },
    { key: "grade", label: "Grade Report" },
    { key: "assessment", label: "Assessment Result" },
    { key: "attendance", label: "Attendance" },
  ]

  function GPASummaryPanel() {
    return (
      <div className="max-w-xl mx-auto border rounded-xl p-8 mt-8">
        <h2 className="text-2xl font-bold text-center mb-4">Grade Point Average (GPA) Summary</h2>
        <hr className="mb-6" />
        <div className="space-y-4 text-lg">
          <div className="flex justify-between"><span>Academic status:</span> <span className="font-bold">Promoted</span></div>
          <div className="flex justify-between"><span>Semester GPA:</span> <span className="font-bold">4.0</span></div>
          <div className="flex justify-between"><span>Cumulative GPA:</span> <span className="font-bold">3.75</span></div>
        </div>
      </div>
    )
  }

  function GradeReportPanel() {
    return (
      <div className="max-w-xl mx-auto border rounded-xl p-8 mt-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Grade Report</h2>
        <p className="text-muted-foreground">(Attach details or images for implementation)</p>
      </div>
    )
  }

  function AssessmentResultPanel() {
    return (
      <div className="max-w-xl mx-auto border rounded-xl p-8 mt-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Assessment Result</h2>
        <p className="text-muted-foreground">(Attach details or images for implementation)</p>
      </div>
    )
  }

  function AttendancePanel() {
    return (
      <div className="max-w-3xl mx-auto border rounded-xl p-8 mt-8">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Course</th>
              <th className="py-2">Instructor</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td>Fundamental of Software Enginerring</td>
              <td>Chala Gemeda</td>
              <td>Present: 11<br />Percentage: 100%</td>
            </tr>
            <tr className="border-b">
              <td>Applied Mathematic I</td>
              <td>Segni Yemaneh</td>
              <td>Present: 17<br />Percentage: 100%</td>
            </tr>
            <tr className="border-b">
              <td>Communication English</td>
              <td>Jemal Kemale</td>
              <td>Present: 15<br />Percentage: 95%</td>
            </tr>
            <tr className="border-b">
              <td>General Chemistry</td>
              <td>Mahetebe Chala</td>
              <td>Present: 10<br />Percentage: 100%</td>
            </tr>
            <tr>
              <td>General Physics</td>
              <td>Hundaole Tola</td>
              <td>Present: 10<br />Percentage: 100%</td>
            </tr>
          </tbody>
        </table>
      </div>
    )
  }
