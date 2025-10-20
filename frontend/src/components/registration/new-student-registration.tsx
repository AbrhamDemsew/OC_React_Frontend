"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { UserPlus, Upload, CheckCircle2 } from "lucide-react"
import { dataStore } from "@/lib/data-store"
import type { Student } from "@/lib/types"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function NewStudentRegistration() {
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string>("") 
  const [success, setSuccess] = useState(false)
  const [lastPaymentId, setLastPaymentId] = useState<string | null>(null)

  // Handle photo change
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPhotoFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  // Add this function at the top of the component
  const generateStudentId = () => {
    const year = new Date().getFullYear().toString().slice(-2);
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    return `OC/${randomNum}/${year}`;
  };
  
  // Update the formData state to include new fields
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    program: "",
    programType: "", // for TVET: regular, extension, weekend
    department: "degree",
    // commonly referenced fields
    studentId: "",
    yearLevel: "1",
    success: false,
    tvetDepartment: "",
    fullNameEnglish: "",
    fullNameAmharic: "",
    // New fields for both departments
    placeOfBirth: "",
    region: "",
    zone: "",
  dateOfBirth: "",
  month: "",
  year: "",
  entryYear: "",
  degreeEligibility: "", // 'entrance' or 'coc'
  entranceExamPoint: "",
  cocSelections: { level1: false, level2: false, level3: false, level4: false },
    sex: "",
    age: "",
    country: "",
    kebele: "",
    emergencyPersonName: "",
    emergencyPersonPhone: "",
    // Degree specific
    programLevel: "",
    workExperienceYears: "",
    cocLevel: "",
    previousSubjects: Array(7).fill({ subject: "", grade: "" }),
    // TVET specific
    level: "1",
    previousLevelGrades: Array(7).fill({ subject: "", grade: "" }),
  })
  
  // Update the handleSubmit function
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  
    const newStudent: Student = {
      id: Date.now().toString(),
      studentId: generateStudentId(),
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      photoUrl: photoPreview || `/placeholder.svg?height=100&width=100&query=student portrait`,
      program: formData.program,
      yearLevel: Number.parseInt(formData.yearLevel),
      // mark registration pending until finance approves
      registrationState: "pending",
      entryYear: formData.entryYear || undefined,
      status: "active",
      enrollmentDate: new Date().toISOString().split("T")[0],
      department: formData.department,
    }

    // Add student and create a pending payment for registration
    dataStore.addStudent(newStudent)

    const payment = {
      id: `pay-${Date.now()}`,
      studentId: newStudent.id,
      amount: 100, // default registration fee (adjust as needed)
      paymentType: "registration" as const,
      paymentDate: new Date().toISOString(),
      status: "pending" as const,
      referenceNumber: `REG-${newStudent.studentId}`,
    }

    dataStore.createPayment(payment)
    setLastPaymentId(payment.id)
    setSuccess(true)

    // Reset form with all fields
    setTimeout(() => {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        program: "",
        programType: "",
        department: formData.department,
        studentId: "",
        yearLevel: "1",
        success: false,
        tvetDepartment: "",
        fullNameEnglish: "",
        fullNameAmharic: "",
        placeOfBirth: "",
        region: "",
        zone: "",
        dateOfBirth: "",
        month: "",
        year: "",
  entryYear: "",
  degreeEligibility: "",
  entranceExamPoint: "",
  cocSelections: { level1: false, level2: false, level3: false, level4: false },
        sex: "",
        age: "",
        country: "",
        kebele: "",
        emergencyPersonName: "",
        emergencyPersonPhone: "",
        programLevel: "",
        workExperienceYears: "",
        cocLevel: "",
        previousSubjects: Array(7).fill({ subject: "", grade: "" }),
        level: "1",
        previousLevelGrades: Array(7).fill({ subject: "", grade: "" }),
      })
      setPhotoFile(null)
      setPhotoPreview("")
      setSuccess(false)
    }, 2000)
  }


  // Dev helper to simulate finance approval (verifies payment and approves student)
  const simulateFinanceApprove = (paymentId: string) => {
    dataStore.approvePayment(paymentId, "finance-user")
    // reflect change in local state to show approved UI
    setFormData({ ...formData, /* no-op; registration state is in store */ })
    setSuccess(false)
  }
  return (
    <div className="space-y-6" suppressHydrationWarning>
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">New Student Registration</h2>
        <p className="text-muted-foreground">Register a new student and create their profile</p>
      </div>

      {formData.success && (
        <Card className="border-green-500 bg-green-500/10">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="h-5 w-5" />
              <p className="font-medium">Student registered successfully!</p>
            </div>
          </CardContent>
        </Card>
      )}

      {lastPaymentId && (
        <Card className="border-yellow-500 bg-yellow-500/10">
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-yellow-800">Registration pending</p>
                <p className="text-sm text-muted-foreground">We sent registration details to Finance. Payment reference: <span className="font-mono">{lastPaymentId}</span></p>
              </div>
              <div className="flex items-center gap-2">
                {/* Dev-only: simulate finance approval */}
                <Button variant="secondary" onClick={() => lastPaymentId && simulateFinanceApprove(lastPaymentId)}>Simulate Finance Approve</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="degree" className="w-full" onValueChange={(value) => setFormData({ ...formData, department: value, program: "" })}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="degree">Department of Degree (Distance)</TabsTrigger>
          <TabsTrigger value="tvet">Department of TVET</TabsTrigger>
        </TabsList>

        <TabsContent value="degree">
          <form onSubmit={handleSubmit}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="h-5 w-5" />
                  Degree Program Registration
                </CardTitle>
                <CardDescription>Enter the new student's details for Distance Program</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* ...existing code for Degree form fields (without student photo and student ID)... */}
                {/* Student Photo (TVET only) */}
                <div className="space-y-2">
                  <Label>Student Photo</Label>
                  <div className="flex items-center gap-4">
                    <div className="h-24 w-24 rounded-lg border-2 border-dashed border-border flex items-center justify-center overflow-hidden bg-muted">
                      {photoPreview ? (
                        <img src={photoPreview} alt="Preview" className="h-full w-full object-cover" />
                      ) : (
                        <Upload className="h-8 w-8 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1">
                      <Input type="file" accept="image/*" onChange={handlePhotoChange} className="cursor-pointer" />
                      <p className="text-xs text-muted-foreground mt-1">Upload a passport-sized photo</p>
                    </div>
                  </div>
                </div>

             

                {/* Basic Information */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="studentId">Student ID *</Label>
                    <Input
                      id="studentId"
                      placeholder="2024-00005"
                      value={formData.studentId}
                      onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="program">Program *</Label>
                    <Select value={formData.program} onValueChange={(value) => setFormData({ ...formData, program: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select program" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Accounting & Finance">Accounting & Finance</SelectItem>
                        <SelectItem value="Management">Management</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      required
                    />
                  </div>
                </div>

                {/* Birth and Location Information */}
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="placeOfBirth">Place of Birth *</Label>
                    <Input
                      id="placeOfBirth"
                      value={formData.placeOfBirth}
                      onChange={(e) => setFormData({ ...formData, placeOfBirth: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="region">Region *</Label>
                    <Input
                      id="region"
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zone">Zone *</Label>
                    <Input
                      id="zone"
                      value={formData.zone}
                      onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
                      required
                    />
                  </div>
                </div>

                {/* Birth day and Age Information */}
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Birth day *</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age *</Label>
                    <Input
                      id="age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="entryYear">Entry Year *</Label>
                    <Input
                      id="entryYear"
                      type="number"
                      placeholder="2025"
                      value={formData.entryYear}
                      onChange={(e) => setFormData({ ...formData, entryYear: e.target.value })}
                      required
                    />
                  </div>
                </div>

                {/* Sex and Country */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="sex">Sex *</Label>
                    <Select value={formData.sex} onValueChange={(value) => setFormData({ ...formData, sex: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select sex" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country *</Label>
                    <Input
                      id="country"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      required
                    />
                  </div>
                </div>

                {/* Program and Level Information */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="program">Program *</Label>
                    <Select value={formData.program} onValueChange={(value) => setFormData({ ...formData, program: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select program" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Accounting & Finance">Accounting & Finance</SelectItem>
                        <SelectItem value="Management">Management</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="programLevel">Program Level *</Label>
                    <Select value={formData.programLevel} onValueChange={(value) => setFormData({ ...formData, programLevel: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Level I</SelectItem>
                        <SelectItem value="2">Level II</SelectItem>
                        <SelectItem value="3">Level III</SelectItem>
                        <SelectItem value="4">Level IV</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Work Experience and COC Level */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="workExperienceYears">Work Experience (Years) *</Label>
                    <Input
                      id="workExperienceYears"
                      type="number"
                      value={formData.workExperienceYears}
                      onChange={(e) => setFormData({ ...formData, workExperienceYears: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="degreeEligibility">Eligibility Method *</Label>
                    <Select value={formData.degreeEligibility} onValueChange={(value) => setFormData({ ...formData, degreeEligibility: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select eligibility" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="entrance">Entrance Exam Point</SelectItem>
                        <SelectItem value="coc">Level IV COC</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Conditional inputs based on eligibility */}
                    {formData.degreeEligibility === "entrance" && (
                      <div className="mt-2">
                        <Label htmlFor="entranceExamPoint">Entrance Exam Point *</Label>
                        <Input
                          id="entranceExamPoint"
                          type="number"
                          placeholder="e.g. 72"
                          value={formData.entranceExamPoint}
                          onChange={(e) => setFormData({ ...formData, entranceExamPoint: e.target.value })}
                        />
                      </div>
                    )}

                    {formData.degreeEligibility === "coc" && (
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-2">
                          <input id="coc1" type="checkbox" checked={formData.cocSelections.level1} onChange={(e) => setFormData({ ...formData, cocSelections: { ...formData.cocSelections, level1: e.target.checked } })} />
                          <Label htmlFor="coc1">Level I</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <input id="coc2" type="checkbox" checked={formData.cocSelections.level2} onChange={(e) => setFormData({ ...formData, cocSelections: { ...formData.cocSelections, level2: e.target.checked } })} />
                          <Label htmlFor="coc2">Level II</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <input id="coc3" type="checkbox" checked={formData.cocSelections.level3} onChange={(e) => setFormData({ ...formData, cocSelections: { ...formData.cocSelections, level3: e.target.checked } })} />
                          <Label htmlFor="coc3">Level III</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <input id="coc4" type="checkbox" checked={formData.cocSelections.level4} onChange={(e) => setFormData({ ...formData, cocSelections: { ...formData.cocSelections, level4: e.target.checked } })} />
                          <Label htmlFor="coc4">Level IV</Label>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Best 7 Subjects */}
                {/* Removed misplaced Department of TVET section */}
                {/* Best 7 Subjects and Grades fields should be rendered here if needed, with proper event handlers */}
                <div className="flex justify-end mt-8">
                  <Button type="submit" className="px-8 py-3 text-lg font-semibold">Register</Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </TabsContent>

        <TabsContent value="tvet">
          <form onSubmit={handleSubmit}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="h-5 w-5" />
                  TVET Program Registration
                </CardTitle>
                <CardDescription>Enter the new student's details for TVET Program</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* TVET Department Selection */}
                <div className="space-y-2">
         {/* Student ID (TVET only) */}
       <div className="space-y-2">
       </div>
                {/* Photo Upload Section */}
                <div className="space-y-2">
                  <Label>Student Photo</Label>
                  <div className="flex items-center gap-4">
                    <div className="h-24 w-24 rounded-lg border-2 border-dashed border-border flex items-center justify-center overflow-hidden bg-muted">
                      {photoPreview ? (
                        <img src={photoPreview} alt="Preview" className="h-full w-full object-cover" />
                      ) : (
                        <Upload className="h-8 w-8 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1">
                      <Input type="file" accept="image/*" onChange={handlePhotoChange} className="cursor-pointer" />
                      <p className="text-xs text-muted-foreground mt-1">Upload a passport-sized photo</p>
                    </div>
                  </div>
                </div>
                    <Label htmlFor="studentId">Student ID *</Label>
                    
                  <Input
                    id="studentId"
                    placeholder="2024-00005"
                    value={formData.studentId}
                    onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                    required
                  />
                  <div className="mt-2">
                    <Label htmlFor="entryYear">Entry Year *</Label>
                    <Input
                      id="entryYear"
                      type="number"
                      placeholder="2025"
                      value={formData.entryYear}
                      onChange={(e) => setFormData({ ...formData, entryYear: e.target.value })}
                      required
                    />
                  </div>
                  <Label htmlFor="tvetDepartment">Department *</Label>
                  <Select value={formData.tvetDepartment || ""} onValueChange={(value) => setFormData({ ...formData, tvetDepartment: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Information Technology">Information Technology</SelectItem>
                      <SelectItem value="Data base Administration">Data base Administration</SelectItem>
                      <SelectItem value="Building Electrical Installation">Building Electrical Installation</SelectItem>
                      <SelectItem value="Marketing & sales management">Marketing & sales management</SelectItem>
                      <SelectItem value="Pharmacy">Pharmacy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Program Type Selection */}
                <div className="space-y-2">
                  <Label htmlFor="programType">Program Type *</Label>
                  <Select value={formData.programType} onValueChange={(value) => setFormData({ ...formData, programType: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select program type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="regular">Regular</SelectItem>
                      <SelectItem value="extension">Extension</SelectItem>
                      <SelectItem value="weekend">Weekend</SelectItem>
                      <SelectItem value="weekend2">Weekend 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Full Name (English & Amharic) */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="fullNameEnglish">Full Name (English) *</Label>
                    <Input
                      id="fullNameEnglish"
                      value={formData.fullNameEnglish || ""}
                      onChange={(e) => setFormData({ ...formData, fullNameEnglish: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fullNameAmharic">Full Name (Amharic)</Label>
                    <Input
                      id="fullNameAmharic"
                      value={formData.fullNameAmharic || ""}
                      onChange={(e) => setFormData({ ...formData, fullNameAmharic: e.target.value })}
                    />
                  </div>
                </div>

                {/* Place of Birth, Region, Zone */}
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="placeOfBirth">Place of Birth *</Label>
                    <Input
                      id="placeOfBirth"
                      value={formData.placeOfBirth}
                      onChange={(e) => setFormData({ ...formData, placeOfBirth: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="region">Region *</Label>
                    <Input
                      id="region"
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zone">Zone *</Label>
                    <Input
                      id="zone"
                      value={formData.zone}
                      onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
                      required
                    />
                  </div>
                </div>

                {/* Date of Birth, Sex, Age, Country, Kebele */}
                <div className="grid gap-4 md:grid-cols-5">
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                    <Input
                      id="dateOfBirth"
                      value={formData.dateOfBirth || ""}
                      onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sex">Sex *</Label>
                    <Select value={formData.sex} onValueChange={(value) => setFormData({ ...formData, sex: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select sex" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age *</Label>
                    <Input
                      id="age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country *</Label>
                    <Input
                      id="country"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="kebele">Kebele *</Label>
                    <Input
                      id="kebele"
                      value={formData.kebele}
                      onChange={(e) => setFormData({ ...formData, kebele: e.target.value })}
                      required
                    />
                  </div>
                </div>

                {/* Phone, Emergency Person Name, Emergency Person Phone */}
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyPersonName">Emergency Person Name</Label>
                    <Input
                      id="emergencyPersonName"
                      value={formData.emergencyPersonName}
                      onChange={(e) => setFormData({ ...formData, emergencyPersonName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyPersonPhone">Emergency Person Phone</Label>
                    <Input
                      id="emergencyPersonPhone"
                      value={formData.emergencyPersonPhone}
                      onChange={(e) => setFormData({ ...formData, emergencyPersonPhone: e.target.value })}
                    />
                  </div>
                </div>

                {/* TVET Level Selection */}
                <div className="space-y-2">
                  <Label htmlFor="level">Program Level *</Label>
                  <Select value={formData.level} onValueChange={(value) => setFormData({ ...formData, level: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Level I</SelectItem>
                      <SelectItem value="2">Level II</SelectItem>
                      <SelectItem value="3">Level III</SelectItem>
                      <SelectItem value="4">Level IV</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4"></div>
              <div className="space-y-2">
                <Label htmlFor="entranceExamPoint">Entrance Exam Point</Label>
                <Input
                  id="entranceExamPoint"
                  type="number"
                  placeholder="e.g. 72"
                  value={formData.entranceExamPoint}
                  onChange={(e) => setFormData({ ...formData, entranceExamPoint: e.target.value })}
                />
                <p className="text-xs text-muted-foreground mt-1">Fill if the student took an entrance exam.</p>
              </div>

                {/* Submit Button */}
                <div className="flex justify-end">
                  <Button type="submit">Register TVET Student</Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </TabsContent>
      </Tabs>
    </div>
  )
}
