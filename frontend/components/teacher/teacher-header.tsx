"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { GraduationCap, LogOut, User, BookOpen, Settings } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import type { TeacherProfile } from "@/lib/mock-data"
import Link from "next/link"
import React from "react";

interface TeacherHeaderProps {
  profile: TeacherProfile
  onLogout: () => void
}

export function TeacherHeader({ profile, onLogout }: TeacherHeaderProps) {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="bg-primary text-primary-foreground p-2 rounded-lg">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg">Oromia College</h1>
            <p className="text-xs text-muted-foreground">Teacher Portal</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/teacher/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
            Dashboard
          </Link>
          <Link href="/teacher/courses" className="text-sm font-medium hover:text-primary transition-colors">
            My Courses
          </Link>
          <Link href="/teacher/students" className="text-sm font-medium hover:text-primary transition-colors">
            Students
          </Link>
          <Link href="/teacher/grades" className="text-sm font-medium hover:text-primary transition-colors">
            Grade Entry
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {(() => {
            const [open, setOpen] = React.useState(false);
            const dropdownRef = React.useRef<HTMLDivElement | null>(null);
            React.useEffect(() => {
              function handleClickOutside(e: MouseEvent) {
                const target = e.target as Node | null
                if (dropdownRef.current && target && !dropdownRef.current.contains(target)) {
                  setOpen(false);
                }
              }
              document.addEventListener("mousedown", handleClickOutside);
              return () => document.removeEventListener("mousedown", handleClickOutside);
            }, []);
            return (
              <div style={{position: 'relative'}} ref={dropdownRef}>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full" onClick={() => setOpen((v) => !v)}>
                  <Avatar>
                    <AvatarImage src={profile.profileImage || "/placeholder.svg"} alt={profile.name} />
                    <AvatarFallback>
                      {profile.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                </Button>
                {open && (
                  <div
                    className="absolute right-0 mt-2 min-w-[14rem] rounded-lg border border-border bg-white dark:bg-black text-black dark:text-white shadow-lg z-[99999] p-3"
                    style={{
                      top: '48px',
                      border: '1px solid #ccc',
                      background: 'var(--popover, white)',
                      color: 'var(--popover-foreground, black)',
                    }}
                  >
                    <div className="font-bold text-base mb-2">{profile.name}</div>
                    <div className="text-xs text-muted-foreground mb-2">{profile.employeeId}</div>
                    <hr className="my-2 border-border" />
                    <Link href="/teacher/profile" className="flex items-center gap-2 py-1.5 text-inherit no-underline hover:text-primary">
                      <User className="mr-2 h-4 w-4" /> Profile
                    </Link>
                    <Link href="/teacher/courses" className="flex items-center gap-2 py-1.5 text-inherit no-underline hover:text-primary">
                      <BookOpen className="mr-2 h-4 w-4" /> My Courses
                    </Link>
                    <Link href="/teacher/settings" className="flex items-center gap-2 py-1.5 text-inherit no-underline hover:text-primary">
                      <Settings className="mr-2 h-4 w-4" /> Settings
                    </Link>
                    <hr className="my-2 border-border" />
                    <div onClick={onLogout} className="flex items-center gap-2 py-1.5 text-red-600 cursor-pointer hover:underline">
                      <LogOut className="mr-2 h-4 w-4" /> Logout
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </div>
    </header>
  )
}
