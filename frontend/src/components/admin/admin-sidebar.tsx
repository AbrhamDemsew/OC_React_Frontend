"use client"

import { useState } from "react"
import {
  GraduationCap,
  Users,
  FileText,
  BookOpen,
  ClipboardList,
  Settings,
  Megaphone,
  BarChart,
  Power,
  Menu,
  X,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from "next/link"

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: GraduationCap },
  { href: "/admin/students", label: "Students", icon: Users },
  { href: "/admin/courses", label: "Courses", icon: BookOpen },
  { href: "/admin/staff", label: "Staff", icon: User },
  { href: "/admin/reports", label: "Reports", icon: BarChart },
  { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
]

const bottomNavItems = [
  { href: "/admin/profile", label: "Profile", icon: User },
  { href: "/admin/settings", label: "Settings", icon: Settings },
]

export function AdminSidebar({ activePath }: { activePath: string }) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  // Logout handler for admin portal
  const handleLogout = () => {
    document.cookie = "admin-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;"
    localStorage.removeItem("currentUser")
    window.location.href = "/"
  }

  return (
    <>
      {/* Mobile overlay */}
      {!isCollapsed && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-screen border-r border-sidebar-border bg-sidebar transition-all duration-300",
          isCollapsed ? "w-0 lg:w-16" : "w-64",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
            {!isCollapsed && (
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
                  <GraduationCap className="h-5 w-5 text-sidebar-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-sm font-semibold text-sidebar-foreground">Admin Portal</h1>
                </div>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="text-sidebar-foreground hover:bg-sidebar-accent"
            >
              {isCollapsed ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />}
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto p-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activePath === item.href
              return (
                <Button
                  asChild
                  key={item.href}
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-3 transition-colors",
                    isActive
                      ? "bg-blue-600 text-white hover:bg-blue-700 font-semibold shadow"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    isCollapsed && "justify-center px-2",
                  )}
                >
                  <Link href={item.href}>
                    <span className="flex items-center">
                      <Icon className="h-5 w-5 shrink-0" />
                      {!isCollapsed && <span className="flex-1 text-left ml-2">{item.label}</span>}
                    </span>
                  </Link>
                </Button>
              )
            })}
          </nav>

          {/* Bottom Navigation */}
          <div className="border-t border-sidebar-border p-2 space-y-1">
            {bottomNavItems.map((item) => {
              const Icon = item.icon
              const isActive = activePath === item.href
              return (
                <Button
                  asChild
                  key={item.href}
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-3 transition-colors",
                    isActive
                      ? "bg-blue-600 text-white hover:bg-blue-700 font-semibold shadow"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    isCollapsed && "justify-center px-2",
                  )}
                >
                  <Link href={item.href}>
                    <span className="flex items-center">
                      <Icon className="h-5 w-5 shrink-0" />
                      {!isCollapsed && <span className="flex-1 text-left ml-2">{item.label}</span>}
                    </span>
                  </Link>
                </Button>
              )
            })}
            {/* Logout Button */}
            <Button
              variant="destructive"
              className={cn(
                "w-full justify-start gap-3 mt-2",
                isCollapsed && "justify-center px-2"
              )}
              onClick={handleLogout}
            >
              <Power className="h-5 w-5 shrink-0" />
              {!isCollapsed && <span className="flex-1 text-left">Logout</span>}
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}
