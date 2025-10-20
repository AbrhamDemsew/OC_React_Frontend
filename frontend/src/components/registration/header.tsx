"use client"

import { ThemeToggle } from "@/components/theme-toggle"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"
import { User, Settings, LogOut } from "lucide-react"

// Demo: get current user from localStorage (mock)
function getCurrentUser() {
  if (typeof window === "undefined") return null
  try {
    return JSON.parse(localStorage.getItem("currentUser") || "null")
  } catch {
    return null
  }
}


export function RegistrationHeader({ setActiveTab }: { setActiveTab?: (tab: string) => void }) {
  const [user, setUser] = useState<any>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setUser(getCurrentUser())
    setHasMounted(true)
  }, [])
  // Close menu on click outside
  useEffect(() => {
    if (!menuOpen) return;
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [menuOpen]);


  // Always provide a fallback string for avatar
  const profileImg = user?.profileImage || undefined
  const profileName = typeof user?.name === "string" && user?.name.trim() ? user.name : "Staff"
  const profileEmail = typeof user?.email === "string" && user?.email.trim() ? user.email : ""

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b bg-background sticky top-0 z-40">
      <div className="font-bold text-lg text-primary">Registration Office</div>
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <div className="relative" ref={menuRef}>
          <Button variant="ghost" className="h-10 w-10 rounded-full" onClick={() => setMenuOpen((v) => !v)}>
            <Avatar>
              <AvatarImage src={profileImg || "/placeholder-user.jpg"} alt={profileName} />
              <AvatarFallback>{profileName.split(" ").map((n: string) => n[0]).join("") || "S"}</AvatarFallback>
            </Avatar>
          </Button>
          {hasMounted && menuOpen && (
            <div
              className="absolute right-0 mt-2 min-w-[14rem] rounded-lg border border-border bg-white dark:bg-black text-black dark:text-white shadow-lg z-[99999] p-3"
            >
              <div className="font-bold text-base mb-2">{profileName}</div>
              <div className="text-xs text-muted-foreground mb-2">{profileEmail}</div>
              <hr className="my-2 border-border" />
              <button
                className="flex items-center gap-2 py-1.5 text-inherit w-full text-left no-underline hover:text-primary"
                onClick={() => {
                  setMenuOpen(false);
                  setActiveTab && setActiveTab("profile");
                }}
              >
                <User className="mr-2 h-4 w-4" /> Profile
              </button>
              <button
                className="flex items-center gap-2 py-1.5 text-inherit w-full text-left no-underline hover:text-primary"
                onClick={() => {
                  setMenuOpen(false);
                  setActiveTab && setActiveTab("settings");
                }}
              >
                <Settings className="mr-2 h-4 w-4" /> Settings
              </button>
              <hr className="my-2 border-border" />
              <button
                className="flex items-center gap-2 py-1.5 text-red-600 cursor-pointer hover:underline w-full text-left"
                onClick={() => {
                  setMenuOpen(false)
                  document.cookie = "registration-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;"
                  localStorage.removeItem("currentUser")
                  window.location.href = "/"
                }}
              >
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
