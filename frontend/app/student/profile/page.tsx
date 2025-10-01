"use client"


import { useState, useRef } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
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

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
        <div className="flex items-center justify-start mb-6">
          <Link href="/student/dashboard">
            <Button variant="outline">&larr; Back to Dashboard</Button>
          </Link>
        </div>
      <form onSubmit={handleSave} className="space-y-8">
        <div className="flex items-center gap-6 mb-8">
          <div className="relative">
            <Avatar className="h-20 w-20">
              <AvatarImage src={imagePreview} alt={profile.name} />
              <AvatarFallback>{profile.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
            </Avatar>
            <button
              type="button"
              className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-1 text-xs hover:bg-primary/80"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Change profile picture"
            >
              Edit
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </div>
          <div className="flex-1">
            <Input
              name="name"
              value={profile.name}
              onChange={handleChange}
              className="text-2xl font-bold mb-1"
              placeholder="Full Name"
            />
            <div className="text-muted-foreground text-sm">{profile.studentId}</div>
            <Input
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="text-sm mt-2"
              placeholder="Email"
              type="email"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="font-semibold mb-2">Personal Info</h3>
            <div>
              <label className="block text-xs font-medium mb-1">Phone</label>
              <Input name="phone" value={profile.phone} onChange={handleChange} type="tel" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Department</label>
              <Input name="department" value={profile.department} readOnly disabled />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Program</label>
              <Input name="program" value={profile.program} readOnly disabled />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Year of Study</label>
              <Input name="yearOfStudy" value={profile.yearOfStudy} readOnly disabled />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Enrollment Date</label>
              <Input name="enrollmentDate" value={profile.enrollmentDate} readOnly disabled />
            </div>
          </div>
          <div className="space-y-3">
            <h3 className="font-semibold mb-2">Academic Info</h3>
            <div>
              <label className="block text-xs font-medium mb-1">GPA</label>
              <Input name="gpa" value={profile.gpa} readOnly disabled />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Total Credits</label>
              <Input name="totalCredits" value={profile.totalCredits} readOnly disabled />
            </div>
          </div>
        </div>
        <Button type="submit" className="w-full">Save Changes</Button>
        {success && <div className="text-green-600 text-sm mt-2">Profile updated!</div>}
      </form>
    </div>
  )
}
