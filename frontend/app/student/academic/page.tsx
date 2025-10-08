"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import { StudentHeader } from "@/components/student/student-header"
import { TranscriptView } from "@/components/student/transcript-view"
import { HeaderActions } from "@/components/student/header-actions"
import { mockStudentProfile, mockAcademicHistory } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AcademicPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = searchParams?.get("tab") || "transcript";
  const [activeTab, setActiveTab] = useState(initialTab);

  const TABS = [
    { key: "transcript", label: "Transcript" },
    { key: "gpa", label: "GPA Summary" },
    { key: "grade", label: "Grade Report" },
    { key: "assessment", label: "Assessment Result" },
    { key: "attendance", label: "Attendance" },
  ];

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== "student") {
      router.push("/");
    }
  }, [router]);

  // Update tab if URL param changes
  useEffect(() => {
    if (searchParams) {
      const tabParam = searchParams.get("tab");
      if (tabParam && tabParam !== activeTab) {
        setActiveTab(tabParam);
      }
    }
  }, [searchParams, activeTab]);

  const [firstName, lastName] = mockStudentProfile.name.split(" ");
  return (
    <div className="min-h-screen bg-background">
      <div className="relative px-4 pt-6 max-w-7xl mx-auto">
        {/* Mobile back button (left-top) */}
        <Link href="/student" aria-label="Back to student dashboard" className="absolute left-3 top-3 md:hidden rounded-md p-2 hover:bg-muted/50">
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </Link>

        {/* Header row: desktop title on the left and header actions on the right */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="hidden lg:block text-3xl font-bold">Academic History</h1>
          </div>

          {/* Header actions: absolute top-right on mobile, static in flow on md+; wrapper reduces padding on mobile */}
          <div className="absolute top-2 right-3 z-50 md:static md:float-right header-actions-compact">
            <div className="p-0 md:p-0">
              <HeaderActions
                imagePreview={mockStudentProfile.profileImage}
                profile={mockStudentProfile}
                firstName={firstName}
                lastName={lastName}
              />
            </div>
          </div>
        </div>
        <div className="clear-both" />
      </div>
      <main className="container mx-auto px-4 py-8 max-w-7xl">

        {/* Desktop header title (top-left) */}
        {/* <div className="hidden lg:block mb-4">
          <h1 className="text-2xl font-semibold">Academic History</h1>
        </div> */}

        {/* Academic History Banner */}
        <div className="w-full bg-[#16b3ac] flex items-center py-2 px-4 md:px-6 mb-8 rounded-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span className="text-white font-semibold text-lg">Academic History</span>
        </div>

        {/* Tab Switcher */}
        <div className="mb-8 border-b border-muted pb-2">
          <div className="flex gap-4 overflow-x-auto no-scrollbar px-2 md:px-0 snap-x snap-mandatory md:justify-center">
          {TABS.map(tab => (
            <button
              key={tab.key}
              className={`text-sm md:text-base font-medium px-3 py-1 rounded-lg transition-all whitespace-nowrap min-w-max snap-start
                ${activeTab === tab.key
                  ? "bg-transparent border border-primary text-primary dark:border-white dark:text-white"
                  : "text-muted-foreground hover:text-primary dark:text-white/80 dark:hover:text-white"}
              `}
              style={activeTab === tab.key ? { boxShadow: "0 0 0 2px var(--primary-color, #16b3ac)" } : {}}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "transcript" && (
          <TranscriptView profile={mockStudentProfile} history={mockAcademicHistory} />
        )}
        {activeTab === "gpa" && <GPASummaryPanel />}
        {activeTab === "grade" && <GradeReportPanel />}
        {activeTab === "assessment" && <AssessmentResultPanel />}
        {activeTab === "attendance" && <AttendancePanel />}
      </main>
    </div>
  );
}

function GPASummaryPanel() {
  return (
  <div className="max-w-xl mx-auto border rounded-xl p-6 mt-8">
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
  // Mock data for two semesters
  const semesters = [
    {
      key: "2022-1",
      label: "2022 First Semester",
      courses: [
        { code: "CS101", title: "Introduction to Programming", credits: 3, grade: "A", gradePoint: 4.0 },
        { code: "MATH01", title: "Applied Mathematics I", credits: 4, grade: "B+", gradePoint: 3.5 },
        { code: "ENG101", title: "Communication English", credits: 3, grade: "A-", gradePoint: 3.7 },
      ],
      summary: {
        totalCredits: 10,
        totalPoints: 37.1,
        gpa: 3.71,
        previousGPA: null,
        cumulativeCredits: 10,
        cumulativePoints: 37.1,
        cumulativeGPA: 3.71,
        status: "Promoted",
      },
    },
    {
      key: "2022-2",
      label: "2022 Second Semester",
      courses: [
        { code: "CS102", title: "Fundamental of Programming", credits: 3, grade: "A+", gradePoint: 4.0 },
        { code: "MATH02", title: "Applied Mathematics II", credits: 4, grade: "B", gradePoint: 3.0 },
        { code: "ENG102", title: "English II", credits: 3, grade: "A", gradePoint: 4.0 },
      ],
      summary: {
        totalCredits: 10,
        totalPoints: 37.1,
        gpa: 3.71,
        previousGPA: 3.71,
        previousCredits: 10,
        previousPoints: 20,
        cumulativeCredits: 25,
        cumulativePoints: 37.1,
        cumulativeGPA: 3.51,
        status: "Promoted",
      },
    },
    {
      key: "2023-1",
      label: "2023 First Semester",
      courses: [
        { code: "CS201", title: "Data Structures", credits: 3, grade: "A", gradePoint: 4.0 },
        { code: "MATH201", title: "Linear Algebra", credits: 4, grade: "B", gradePoint: 3.0 },
        { code: "ENG201", title: "Technical Writing", credits: 3, grade: "A-", gradePoint: 3.7 },
      ],
      summary: {
        totalCredits: 10,
        totalPoints: 37.1,
        gpa: 3.71,
        previousGPA: 3.51,
        previousCredits: 25,
        previousPoints: 37.1,
        cumulativeCredits: 35,
        cumulativePoints: 74.2,
        cumulativeGPA: 3.65,
        status: "Promoted",
      },
    },
    {
      key: "2023-2",
      label: "2023 Second Semester",
      courses: [
        { code: "CS202", title: "Algorithms", credits: 3, grade: "A", gradePoint: 4.0 },
        { code: "MATH202", title: "Probability & Statistics", credits: 4, grade: "B+", gradePoint: 3.5 },
        { code: "ENG202", title: "Advanced English", credits: 3, grade: "A", gradePoint: 4.0 },
      ],
      summary: {
        totalCredits: 10,
        totalPoints: 37.1,
        gpa: 3.71,
        previousGPA: 3.65,
        previousCredits: 35,
        previousPoints: 74.2,
        cumulativeCredits: 45,
        cumulativePoints: 111.3,
        cumulativeGPA: 3.71,
        status: "Promoted",
      },
    },
  ];

  const [selectedSemester, setSelectedSemester] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSelect = (key: string) => {
    setSelectedSemester(key);
    setDropdownOpen(false);
  };

  const semester = semesters.find(s => s.key === selectedSemester);

  return (
    <div className="max-w-3xl mx-auto mt-8">
      {/* Dropdown */}
      <div className="mb-8">
        <div className="relative">
          <button
            className="w-full text-left px-5 py-4 border rounded-lg bg-background text-lg font-medium flex items-center justify-between"
            onClick={() => setDropdownOpen(v => !v)}
          >
            {selectedSemester ? semesters.find(s => s.key === selectedSemester)?.label : "Please Select ..."}
            <span className="ml-2">{dropdownOpen ? "▲" : "▼"}</span>
          </button>
          {dropdownOpen && (
            <div className="absolute left-0 right-0 mt-1 z-10 bg-background border rounded-lg shadow-lg">
              {semesters.map(s => (
                <button
                  key={s.key}
                  className="w-full text-left px-5 py-4 border-b last:border-b-0 text-lg font-medium hover:bg-muted"
                  onClick={() => handleSelect(s.key)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Table and summary */}
      {semester && (
        <div className="bg-background border rounded-xl p-4">
          <h2 className="text-xl font-bold mb-4">Academic Year {semester.label.replace("Semester", "- Semester")}</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[640px] mb-2">
              <thead>
                <tr className="border-b">
                  <th className="py-3 px-2">Course Code</th>
                  <th className="py-3 px-2">Course Title</th>
                  <th className="py-3 px-2">Credits</th>
                  <th className="py-3 px-2">Grade</th>
                  <th className="py-3 px-2">Grade Point</th>
                </tr>
              </thead>
              <tbody>
                {semester.courses.map(course => (
                  <tr key={course.code} className="border-b">
                    <td className="py-3 px-2">{course.code}</td>
                    <td className="py-3 px-2">{course.title}</td>
                    <td className="py-3 px-2">{course.credits}</td>
                    <td className="py-3 px-2">{course.grade}</td>
                    <td className="py-3 px-2">{course.gradePoint}</td>
                  </tr>
                ))}
                <tr className="bg-muted font-semibold">
                  <td colSpan={2} className="py-3 px-2">Total</td>
                  <td className="py-3 px-2">{semester.summary.totalCredits}</td>
                  <td></td>
                  <td className="py-3 px-2">{semester.summary.totalPoints}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile-friendly card list fallback */}
          <div className="md:hidden space-y-3">
            {semester.courses.map(course => (
              <div key={course.code} className="border rounded-lg p-3 bg-background">
                <div className="flex justify-between items-start">
                  <div className="font-semibold">{course.code}</div>
                  <div className="text-sm">Credits: {course.credits}</div>
                </div>
                <div className="text-sm text-muted-foreground">{course.title}</div>
                <div className="mt-2 flex gap-3">
                  <div className="font-semibold">Grade: <span className="font-normal">{course.grade}</span></div>
                  <div className="font-semibold">GP: <span className="font-normal">{course.gradePoint}</span></div>
                </div>
              </div>
            ))}
            <div className="font-semibold">Total Credits: {semester.summary.totalCredits} — Points: {semester.summary.totalPoints}</div>
          </div>
          {/* Summary Section */}
          <div className="mt-20">
            <h3 className="text-lg font-bold mb-4">Semester Performance Summary</h3>
            <table className="w-full text-left mb-2">
              <thead>
                <tr>
                  <th className="font-semibold py-2 px-2">Semester Status</th>
                  <th className="font-semibold py-2 px-2">Credit Hour</th>
                  <th className="font-semibold py-2 px-2">Grade Points</th>
                  <th className="font-semibold py-2 px-2">Grade Points Average</th>
                </tr>
              </thead>
              <tbody>
                {semester.summary.previousGPA === null ? (
                  <tr>
                    <td className="py-2 px-2 text-muted-foreground">There is No previous GPA!</td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                ) : (
                  <tr className="text-muted-foreground">
                    <td className="py-2 px-2">Previous Semester Total</td>
                    <td className="py-2 px-2">{semester.summary.previousCredits}</td>
                    <td className="py-2 px-2">{semester.summary.previousPoints}</td>
                    <td className="py-2 px-2">{semester.summary.previousGPA}</td>
                  </tr>
                )}
                <tr>
                  <td className="py-2 px-2 font-semibold">Semester Total</td>
                  <td className="py-2 px-2">{semester.summary.totalCredits}</td>
                  <td className="py-2 px-2">{semester.summary.totalPoints}</td>
                  <td className="py-2 px-2">{semester.summary.gpa}</td>
                </tr>
                <tr>
                  <td className="py-2 px-2 font-semibold">Cumulative Average</td>
                  <td className="py-2 px-2">{semester.summary.cumulativeCredits}</td>
                  <td className="py-2 px-2">{semester.summary.cumulativePoints}</td>
                  <td className="py-2 px-2">{semester.summary.cumulativeGPA}</td>
                </tr>
              </tbody>
            </table>
            <div className="w-full font-semibold flex">
              <div className="bg-muted px-4 py-2 w-1/2">Academic Status</div>
              <div className="bg-green-600 px-4 py-2 w-1/2 text-white font-bold">{semester.summary.status}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


function AssessmentResultPanel() {
  // Mock course and assessment data
  const courses = [
    {
      code: "PHYS1101",
      title: "General Physics",
      instructor: "TBA",
      assessments: [
        { name: "Class Activity and Attendance", type: "continuous", max: 15, result: 15 },
        { name: "Test", type: "continuous", max: 20, result: 15 },
        { name: "Assignment", type: "continuous", max: 15, result: 15 },
        { name: "Final", type: "final", max: 50, result: 26 },
      ],
      total: 100,
      resultTotal: 71,
      grade: "B",
    },
    {
      code: "CHEM1101",
      title: "General Chemistry",
      instructor: "TBA",
      assessments: [
        { name: "Class Activity and Attendance", type: "continuous", max: 15, result: 13 },
        { name: "Test", type: "continuous", max: 20, result: 16 },
        { name: "Assignment", type: "continuous", max: 15, result: 14 },
        { name: "Final", type: "final", max: 50, result: 30 },
      ],
      total: 100,
      resultTotal: 73,
      grade: "B+",
    },
    {
      code: "MATH1101",
      title: "Applied Mathematics I",
      instructor: "TBA",
      assessments: [
        { name: "Class Activity and Attendance", type: "continuous", max: 15, result: 14 },
        { name: "Test", type: "continuous", max: 20, result: 18 },
        { name: "Assignment", type: "continuous", max: 15, result: 13 },
        { name: "Final", type: "final", max: 50, result: 32 },
      ],
      total: 100,
      resultTotal: 77,
      grade: "A-",
    },
    {
      code: "CSE1104",
      title: "Fundamentals of Programming",
      instructor: "TBA",
      assessments: [
        { name: "Class Activity and Attendance", type: "continuous", max: 15, result: 12 },
        { name: "Test", type: "continuous", max: 20, result: 17 },
        { name: "Assignment", type: "continuous", max: 15, result: 13 },
        { name: "Final", type: "final", max: 50, result: 35 },
      ],
      total: 100,
      resultTotal: 77,
      grade: "A-",
    },
    {
      code: "ENLA1001",
      title: "Communicative English",
      instructor: "TBA",
      assessments: [
        { name: "Class Activity and Attendance", type: "continuous", max: 15, result: 14 },
        { name: "Test", type: "continuous", max: 20, result: 19 },
        { name: "Assignment", type: "continuous", max: 15, result: 15 },
        { name: "Final", type: "final", max: 50, result: 40 },
      ],
      total: 100,
      resultTotal: 88,
      grade: "A",
    },
  ];

  const [selectedCourse, setSelectedCourse] = useState("");
  const course = courses.find(c => c.code === selectedCourse);

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <div className="border rounded-xl p-6 bg-background">
        <div className="mb-6">
          <span className="font-semibold text-primary">* Choose Course to view assessment result for that course</span>
        </div>
        <div className="mb-6">
          <select
            className="w-full px-3 py-2 border rounded-lg bg-background text-base md:text-lg font-medium"
            value={selectedCourse}
            onChange={e => setSelectedCourse(e.target.value)}
          >
            <option value="">Please Select...</option>
            {courses.map(c => (
              <option key={c.code} value={c.code}>
                {c.title} ({c.code})
              </option>
            ))}
          </select>
        </div>
        {!selectedCourse && <div className="text-muted-foreground">Select Course Enrollment</div>}
        {course && (
          <div className="border rounded-lg p-4 bg-muted/30">
            <div className="mb-4">
              <div className="font-semibold">Course Title: <span className="font-normal">{course.title}</span></div>
              <div className="font-semibold">Course Code: <span className="font-normal">{course.code}</span></div>
              <div className="font-semibold">Instructor: <span className="font-normal">{course.instructor}</span></div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[420px] mb-2">
              <thead>
                <tr className="border-b">
                  <th className="py-2 px-2">Assessment Name</th>
                  <th className="py-2 px-2">Assessment Type</th>
                  <th className="py-2 px-2">Maximum Mark</th>
                  <th className="py-2 px-2">Result</th>
                </tr>
              </thead>
              <tbody>
                {course.assessments.map((a, idx) => (
                  <tr key={a.name} className="border-b">
                    <td className="py-2 px-2">{a.name}</td>
                    <td className="py-2 px-2">{a.type}</td>
                    <td className="py-2 px-2">{a.max}</td>
                    <td className="py-2 px-2">{a.result}</td>
                  </tr>
                ))}
                <tr className="font-semibold">
                  <td className="py-2 px-2">Totals</td>
                  <td></td>
                  <td className="py-2 px-2">{course.total}</td>
                  <td className="py-2 px-2">{course.resultTotal}/100</td>
                </tr>
              </tbody>
              </table>
            </div>

            {/* Mobile-friendly assessment cards */}
            <div className="md:hidden space-y-3">
              {course.assessments.map(a => (
                <div key={a.name} className="border rounded-lg p-3 bg-background">
                  <div className="font-semibold">{a.name}</div>
                  <div className="text-sm text-muted-foreground">Type: {a.type}</div>
                  <div className="mt-2 flex justify-between text-sm">
                    <div>Max: {a.max}</div>
                    <div>Result: {a.result}</div>
                  </div>
                </div>
              ))}
              <div className="font-semibold">Totals: {course.resultTotal}/100</div>
            </div>
            <div className="flex items-center gap-4 mt-2">
              <span className="font-semibold">Grade</span>
              <span className="px-4 py-2 rounded font-bold"
                style={{
                  background: 'var(--primary-color, #16b3ac)',
                  color: 'white',
                  boxShadow: '0 0 0 1px var(--primary-color, #16b3ac)',
                }}
              >{course.grade}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AttendancePanel() {
  const attendanceData = [
    {
      course: "Fundamental of Software Engineering",
      instructor: "Chala Gemeda",
      present: 11,
      percentage: "100%",
    },
    {
      course: "Applied Mathematics I",
      instructor: "Segni Yemaneh",
      present: 17,
      percentage: "100%",
    },
    {
      course: "Communication English",
      instructor: "Jemal Kemale",
      present: 15,
      percentage: "95%",
    },
    {
      course: "General Chemistry",
      instructor: "Mahetebe Chala",
      present: 10,
      percentage: "100%",
    },
    {
      course: "General Physics",
      instructor: "Hundaole Tola",
      present: 10,
      percentage: "100%",
    },
    {
      course: "Discrete Mathematics",
      instructor: "Amanuel Tadesse",
      present: 12,
      percentage: "92%",
    },
    {
      course: "Database Systems",
      instructor: "Selamawit Bekele",
      present: 14,
      percentage: "97%",
    },
  ];
  return (
    <div className="max-w-3xl mx-auto border rounded-xl p-6 mt-8">
      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[480px]">
          <thead>
            <tr className="border-b">
              <th className="py-3 px-4">Course</th>
              <th className="py-3 px-4">Instructor</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {attendanceData.map((row, idx) => (
              <tr key={row.course} className="border-b">
                <td className="py-3 px-4 whitespace-nowrap text-sm md:text-base">{row.course}</td>
                <td className="py-3 px-4 whitespace-nowrap text-sm md:text-base">{row.instructor}</td>
                <td className="py-3 px-4 whitespace-nowrap text-sm md:text-base">
                  Present: {row.present}<br />Percentage: {row.percentage}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile-friendly attendance cards */}
      <div className="md:hidden space-y-3 mt-4">
        {attendanceData.map(row => (
          <div key={row.course} className="border rounded-lg p-3 bg-background">
            <div className="font-semibold text-sm">{row.course}</div>
            <div className="text-sm text-muted-foreground">{row.instructor}</div>
            <div className="mt-2 text-sm">Present: {row.present} — {row.percentage}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
