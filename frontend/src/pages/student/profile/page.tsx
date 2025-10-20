"use client"


import { useState, useRef, useEffect } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { HeaderActions } from "@/components/student/header-actions"
// ...existing code...
import { mockStudentProfile } from "@/lib/mock-data"
import Link from "next/dist/client/link"

export default function StudentProfilePage() {
  const [profile, setProfile] = useState({ ...mockStudentProfile })
  const [success, setSuccess] = useState(false)
  const [imagePreview, setImagePreview] = useState(profile.profileImage || "/placeholder.svg")
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setProfile((prev) => ({ ...prev, [name]: value }))
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
        setProfile((prev) => ({ ...prev, profileImage: reader.result as string }))
      }
      reader.readAsDataURL(file)
    }
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    // Only save editable fields to localStorage
    const editableProfile = {
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      profileImage: profile.profileImage,
    }
    localStorage.setItem("studentProfile", JSON.stringify(editableProfile))
    setSuccess(true)
    setTimeout(() => setSuccess(false), 2000)
  }

  // Split name for first/last name fields
  const [firstName, lastName] = profile.name.split(" ")

  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      {/* Header with icons in top right */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">Student Profile</h1>
          <p className="text-muted-foreground text-lg mt-2">Manage your personal and academic information</p>
        </div>
        <HeaderActions imagePreview={imagePreview} profile={profile} firstName={firstName} lastName={lastName} />
      </div>
      {/* Profile Card Section */}
      <div className="rounded-3xl shadow-xl bg-gradient-to-br from-[#16b3ac]/10 to-background p-0 mb-12 flex flex-col md:flex-row items-center gap-0 md:gap-8">
        <div className="flex flex-col items-center justify-center p-10 md:p-12 bg-white dark:bg-card rounded-3xl md:rounded-r-none w-full md:w-1/3">
          <Avatar className="h-40 w-40 mb-4 shadow-lg border-4 border-primary">
            <AvatarImage src={imagePreview} alt={profile.name} />
            <AvatarFallback className="text-4xl font-bold">{firstName?.[0]}{lastName?.[0]}</AvatarFallback>
          </Avatar>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
          <Button type="button" variant="outline" className="w-40 text-base font-semibold mt-2" onClick={() => fileInputRef.current?.click()}>
            Change Photo
          </Button>
          <div className="mt-6 text-center">
            <div className="text-2xl font-bold">{profile.name}</div>
            <div className="text-muted-foreground text-lg">{profile.program} &bull; {profile.department}</div>
            <div className="text-muted-foreground text-sm mt-1">Student ID: <span className="font-semibold">{profile.studentId}</span></div>
          </div>
        </div>
        {/* Editable Info */}
        <form onSubmit={handleSave} className="flex-1 p-10 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-medium mb-1">First Name</label>
            <Input name="firstName" value={firstName || ""} onChange={e => setProfile(p => ({ ...p, name: `${e.target.value} ${lastName || ""}` }))} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Last Name</label>
            <Input name="lastName" value={lastName || ""} onChange={e => setProfile(p => ({ ...p, name: `${firstName || ""} ${e.target.value}` }))} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <Input name="email" value={profile.email} onChange={handleChange} type="email" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone Number</label>
            <Input name="phone" value={profile.phone} onChange={handleChange} type="tel" />
          </div>
          <div className="md:col-span-2 flex justify-end mt-4">
            <Button type="submit" className="w-full md:w-auto text-base py-3 rounded-xl">Save Changes</Button>
          </div>
          {success && <div className="md:col-span-2 text-green-600 text-sm mt-2 text-center">Profile updated!</div>}
        </form>
      </div>
      {/* Academic Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-card rounded-2xl shadow-md p-8">
        <div>
          <div className="font-semibold text-lg mb-2">Academic Details</div>
          <div className="space-y-2">
            <div><span className="font-semibold">Year of Study:</span> <span className="text-muted-foreground">{profile.yearOfStudy}</span></div>
            <div><span className="font-semibold">Status:</span> <span className="text-muted-foreground">{profile.status}</span></div>
            <div><span className="font-semibold">Enrollment Date:</span> <span className="text-muted-foreground">{profile.enrollmentDate}</span></div>
          </div>
        </div>
        <div>
          <div className="font-semibold text-lg mb-2">Program Details</div>
          <div className="space-y-2">
            <div><span className="font-semibold">Program:</span> <span className="text-muted-foreground">{profile.program}</span></div>
            <div><span className="font-semibold">Department:</span> <span className="text-muted-foreground">{profile.department}</span></div>
            <div><span className="font-semibold">Student ID:</span> <span className="text-muted-foreground">{profile.studentId}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
