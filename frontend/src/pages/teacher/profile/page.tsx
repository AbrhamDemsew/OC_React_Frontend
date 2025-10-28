"use client"
import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Mail, Phone, MapPin, Calendar, Shield, FileText, CreditCard, BookOpen, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"



export function ProfilePage() {
  // Demo state (replace with real user data in production)
  const [editMode, setEditMode] = useState(false)
  const [profile, setProfile] = useState({
    firstName: "Dr. Chaltu",
    lastName: "Tadesse",
    email: "chaltu.tadesse@university.edu",
    phone: "+1 (555) 123-4567",
    office: "Administration Building, Room 205",
    officeHours: "Mon-Fri, 9:00 AM - 5:00 PM",
    photoUrl: "",
  })
  const [photoPreview, setPhotoPreview] = useState<string>("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    setEditMode(false)
    // Save logic here (API call, etc.)
  }

  const handleCancel = () => {
    setEditMode(false)
    setPhotoPreview("")
    // Optionally reset form to original values
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Staff Profile</h2>
        <p className="text-muted-foreground">View and update your profile information</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex flex-col items-center text-center">
              <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mb-4 overflow-hidden">
                {photoPreview || profile.photoUrl ? (
                  <img src={photoPreview || profile.photoUrl} alt="Profile" className="h-24 w-24 object-cover rounded-full" />
                ) : (
                  <User className="h-12 w-12 text-primary" />
                )}
                {editMode && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute mt-20 ml-16 rounded-full shadow"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
                )}
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handlePhotoChange}
                />
              </div>
              <CardTitle className="text-xl">{profile.firstName} {profile.lastName}</CardTitle>
              <CardDescription>Registration Staff</CardDescription>
              <Badge className="mt-2" variant="secondary">
                Active
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Shield className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="font-medium text-foreground">Staff ID</p>
                <p className="text-muted-foreground">STF-2024-001</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="font-medium text-foreground">Joined</p>
                <p className="text-muted-foreground">January 15, 2024</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>Your contact details and office location</CardDescription>
            </div>
            {!editMode && (
              <Button variant="outline" size="sm" onClick={() => setEditMode(true)}>
                Edit
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-6">
            <form
              onSubmit={e => {
                e.preventDefault();
                handleSave();
              }}
              className="grid gap-6 sm:grid-cols-2"
            >
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">First Name</label>
                <Input
                  id="firstName"
                  value={profile.firstName}
                  disabled={!editMode}
                  onChange={e => setProfile(p => ({ ...p, firstName: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Last Name</label>
                <Input
                  id="lastName"
                  value={profile.lastName}
                  disabled={!editMode}
                  onChange={e => setProfile(p => ({ ...p, lastName: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email Address</label>
                <Input
                  id="email"
                  value={profile.email}
                  disabled={!editMode}
                  onChange={e => setProfile(p => ({ ...p, email: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Phone Number</label>
                <Input
                  id="phone"
                  value={profile.phone}
                  disabled={!editMode}
                  onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="office" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Office Location</label>
                <Input
                  id="office"
                  value={profile.office}
                  disabled={!editMode}
                  onChange={e => setProfile(p => ({ ...p, office: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="officeHours" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Office Hours</label>
                <Input
                  id="officeHours"
                  value={profile.officeHours}
                  disabled={!editMode}
                  onChange={e => setProfile(p => ({ ...p, officeHours: e.target.value }))}
                />
              </div>
              {editMode && (
                <div className="col-span-2 flex gap-4 mt-4">
                  <Button type="submit" variant="default">Save</Button>
                  <Button type="button" variant="outline" onClick={handleCancel}>Cancel</Button>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Permissions & Access (teacher-appropriate) */}
      <Card>
        <CardHeader>
          <CardTitle>Permissions & Access</CardTitle>
          <CardDescription>Your teacher account permissions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <div className="h-10 w-10 rounded-full bg-chart-1/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-chart-1" />
              </div>
              <div>
                <p className="font-medium text-foreground">Grade Submission</p>
                <p className="text-xs text-muted-foreground">Can enter and edit student grades</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <div className="h-10 w-10 rounded-full bg-chart-2/10 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-chart-2" />
              </div>
              <div>
                <p className="font-medium text-foreground">Course Materials</p>
                <p className="text-xs text-muted-foreground">Upload and manage course content</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <div className="h-10 w-10 rounded-full bg-chart-3/10 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-chart-3" />
              </div>
              <div>
                <p className="font-medium text-foreground">Attendance Management</p>
                <p className="text-xs text-muted-foreground">Record and export attendance</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <div className="h-10 w-10 rounded-full bg-chart-4/10 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-chart-4" />
              </div>
              <div>
                <p className="font-medium text-foreground">Schedule Management</p>
                <p className="text-xs text-muted-foreground">View and request timetable changes</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <div className="h-10 w-10 rounded-full bg-chart-5/10 flex items-center justify-center">
                <User className="h-5 w-5 text-chart-5" />
              </div>
              <div>
                <p className="font-medium text-foreground">Student Advising</p>
                <p className="text-xs text-muted-foreground">Access advisee records and notes</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border bg-primary/10 p-4">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">Reports & Analytics</p>
                <p className="text-xs text-muted-foreground">View class and student performance reports</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
export default ProfilePage