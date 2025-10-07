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
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Profile</h1>
          <p className="text-muted-foreground">view and Edit your Profile</p>
        </div>
        <HeaderActions imagePreview={imagePreview} profile={profile} firstName={firstName} lastName={lastName} />
      </div>
      <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left column: profile image and editable contact info */}
        <div className="flex flex-col items-center gap-6">
          <Avatar className="h-44 w-44 mb-2">
            <AvatarImage src={imagePreview} alt={profile.name} />
            <AvatarFallback className="text-3xl">{firstName?.[0]}{lastName?.[0]}</AvatarFallback>
          </Avatar>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
          <Button type="button" variant="outline" className="w-44 text-base font-semibold" onClick={() => fileInputRef.current?.click()}>
            Choose File
          </Button>
          <div className="w-full flex flex-col gap-4 mt-6">
            <label className="text-sm font-medium">First Name</label>
            <Input name="firstName" value={firstName || ""} onChange={e => setProfile(p => ({ ...p, name: `${e.target.value} ${lastName || ""}` }))} />
            <label className="text-sm font-medium">Last Name</label>
            <Input name="lastName" value={lastName || ""} onChange={e => setProfile(p => ({ ...p, name: `${firstName || ""} ${e.target.value}` }))} />
            <label className="text-sm font-medium">Email Address</label>
            <Input name="email" value={profile.email} onChange={handleChange} type="email" />
            <label className="text-sm font-medium">Phone number</label>
            <Input name="phone" value={profile.phone} onChange={handleChange} type="tel" />
          </div>
          <div className="w-full flex justify-center mt-8">
            <Button type="submit" className="w-full max-w-md text-lg py-4 rounded-xl">Save Changes</Button>
          </div>
          {success && <div className="text-green-600 text-sm mt-2 text-center">Profile updated!</div>}
        </div>
        {/* Right column: static student info */}
        <div className="flex flex-col gap-6 justify-center md:items-start items-center mt-10 md:mt-0">
          <div className="font-semibold">Student ID</div>
          <div className="text-muted-foreground">{profile.studentId}</div>
          <div className="font-semibold mt-2">Department</div>
          <div className="text-muted-foreground">{profile.department}</div>
          <div className="font-semibold mt-2">Program</div>
          <div className="text-muted-foreground">{profile.program}</div>
          <div className="font-semibold mt-2">Enrollment Date</div>
          <div className="text-muted-foreground">{profile.enrollmentDate}</div>
        </div>
      </form>
    </div>
  )
}
