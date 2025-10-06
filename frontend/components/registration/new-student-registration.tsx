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
    // New fields for both departments
    placeOfBirth: "",
    region: "",
    zone: "",
    dateOfBirth: "",
    month: "",
    year: "",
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
      status: "active",
      enrollmentDate: new Date().toISOString().split("T")[0],
      department: formData.department,
    }

    dataStore.addStudent(newStudent)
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
        placeOfBirth: "",
        region: "",
        zone: "",
        dateOfBirth: "",
        month: "",
        year: "",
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

                {/* Date of Birth Information */}
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="month">Month *</Label>
                    <Select value={formData.month} onValueChange={(value) => setFormData({ ...formData, month: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select month" />
                      </SelectTrigger>
                      <SelectContent>
                        {["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].map((month) => (
                          <SelectItem key={month} value={month}>{month}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year">Year *</Label>
                    <Input
                      id="year"
                      type="number"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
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
                    <Label htmlFor="cocLevel">COC Level *</Label>
                    <Select value={formData.cocLevel} onValueChange={(value) => setFormData({ ...formData, cocLevel: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select COC level" />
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

                {/* Best 7 Subjects */}
                <div className="space-y-4">
                  <Label>Best 7 Subjects and Grades *</Label>
                  {formData.previousSubjects.map((_, index) => (
                    <div key={index} className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Input
                          placeholder={`Subject ${index + 1}`}
                          value={formData.previousSubjects[index].subject}
                          onChange={(e) => {
                            const newSubjects = [...formData.previousSubjects]
                            newSubjects[index].subject = e.target.value
                            setFormData({ ...formData, previousSubjects: newSubjects })
                          }}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Input
                          placeholder="Grade"
                          value={formData.previousSubjects[index].grade}
                          onChange={(e) => {
                            const newSubjects = [...formData.previousSubjects]
                            newSubjects[index].grade = e.target.value
                            setFormData({ ...formData, previousSubjects: newSubjects })
                          }}
                          required
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Rest of the form remains the same */}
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
                    </SelectContent>
                  </Select>
                </div>

                {/* Similar personal information fields as Degree form */}
                {/* ... */}

                {/* TVET Specific Level Selection */}
                <div className="space-y-2">
                  <Label htmlFor="level">Level *</Label>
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

                {/* Previous Level Grades (shown only for Level II and above) */}
                {formData.level !== "1" && (
                  <div className="space-y-4">
                    <Label>Previous Level Best 7 Subjects and Grades *</Label>
                    {formData.previousLevelGrades.map((_, index) => (
                      <div key={index} className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Input
                            placeholder={`Subject ${index + 1}`}
                            value={formData.previousLevelGrades[index].subject}
                            onChange={(e) => {
                              const newGrades = [...formData.previousLevelGrades]
                              newGrades[index].subject = e.target.value
                              setFormData({ ...formData, previousLevelGrades: newGrades })
                            }}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Input
                            placeholder="Grade"
                            value={formData.previousLevelGrades[index].grade}
                            onChange={(e) => {
                              const newGrades = [...formData.previousLevelGrades]
                              newGrades[index].grade = e.target.value
                              setFormData({ ...formData, previousLevelGrades: newGrades })
                            }}
                            required
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Rest of the form remains the same */}
              </CardContent>
            </Card>
          </form>
        </TabsContent>
      </Tabs>
    </div>
  )
}
