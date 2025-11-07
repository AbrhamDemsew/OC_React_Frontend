"use client"
import { useState, useRef, useEffect } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { User } from "lucide-react"
import { getCurrentUser } from "@/lib/auth"
import type { AdminProfile } from "@/lib/mock-data"
import { mockAdminProfile } from "@/lib/mock-data"

export function AdminHeader({ profile, onLogout }: { profile?: AdminProfile; onLogout?: () => void }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)
  const [user, setUser] = useState<any | null>(null)

  useEffect(() => {
    setMounted(true)
    const current = getCurrentUser()
    setUser(current)
  }, [])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target as Node | null
      if (ref.current && target && !ref.current.contains(target)) {
        setOpen(false)
      }
    }
    if (open) document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [open])

  if (!mounted) return null

  const effectiveProfile = profile || mockAdminProfile

  return (
    <header className="fixed top-0 left-0 right-0 lg:left-64 z-50 border-b bg-card">
      <div className="container mx-auto max-w-7xl px-6 py-3 flex items-center justify-end">
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <div className="relative" ref={ref}>
        <button
          className="rounded-full p-2 hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Open profile menu"
          onClick={() => setOpen((v) => !v)}
        >
          <User className="h-7 w-7 text-foreground" />
        </button>
        {open && (
          <div className="absolute right-0 mt-2 w-64 bg-background border rounded-xl shadow-lg z-50 p-4 flex flex-col gap-3 animate-fade-in">
            <div className="flex flex-col items-center text-center mb-2">
              <Avatar className="h-14 w-14 mb-2">
                <AvatarImage src={mounted ? (user?.profileImage || effectiveProfile.profileImage) : undefined} alt={user?.name || effectiveProfile.name} />
                <AvatarFallback>
                  {(user?.name || effectiveProfile.name)
                    .split(" ")
                    .map((n: string) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <span className="font-semibold text-lg">{user?.name || effectiveProfile.name}</span>
              <span className="text-muted-foreground text-sm"> {user?.role || effectiveProfile.role}</span>
              <span className="text-muted-foreground text-sm">{effectiveProfile.employeeId} {effectiveProfile.position ? `— ${effectiveProfile.position}` : ""}</span>
            </div>
            <button
              className="flex items-center gap-2 w-full px-3 py-2 rounded-md hover:bg-muted transition text-foreground text-base"
              onClick={() => {
                window.location.href = "/admin/profile";
              }}
            >
              <User className="h-5 w-5" />
              Profile
            </button>
            <button
              className="flex items-center gap-2 w-full px-3 py-2 rounded-md bg-destructive/90 hover:bg-destructive text-white transition text-base"
              onClick={() => {
                if (onLogout) {
                  onLogout()
                } else {
                  document.cookie = "admin-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
                  localStorage.removeItem("currentUser");
                  window.location.href = "/";
                }
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              Logout
            </button>
          </div>
        )}
          </div>
        </div>
      </div>
    </header>
  )
}
