"use client"

import { useState } from "react"
import {
  GraduationCap,
  UserPlus,
  FileEdit,
  CreditCard,
  Calendar,
  FileText,
  BookOpen,
  ClipboardList,
  User,
  Settings,
  Menu,
  X,
  Power,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Image from "next/image"

type SidebarProps = {
  activeTab: string
  setActiveTab: (tab: string) => void
  pendingRequests: number
  pendingPayments: number
}

export function Sidebar({ activeTab, setActiveTab, pendingRequests, pendingPayments }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const navItems = [
    { id: "overview", label: "Overview", icon: GraduationCap },
    { id: "new-student", label: "New Student", icon: UserPlus },
    { id: "register", label: "Register Students", icon: UserPlus },
    { id: "add-drop", label: "Add/Drop Requests", icon: FileEdit, badge: pendingRequests },
    { id: "payments", label: "Verify Payments", icon: CreditCard, badge: pendingPayments },
    { id: "schedules", label: "View Schedules", icon: Calendar },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "academic", label: "Academic Records", icon: BookOpen },
    { id: "semester", label: "Semester Tracking", icon: ClipboardList },
  ]

  const bottomNavItems = [
    { id: "profile", label: "Profile", icon: User },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  // Logout handler for registration portal
  const handleLogout = () => {
    document.cookie = "registration-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    localStorage.removeItem("currentUser");
    window.location.href = ("/");
  };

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
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sidebar-primary overflow-hidden">
                  <Image
                    src="/OIP.webp"
                    alt="Oromia collage Logo"
                    width={50}
                    height={50}
                    className="rounded-full object-cover"
                  />
                </div>
                <div>
                  <h1 className="text-sm font-semibold text-sidebar-foreground">Registration Office</h1>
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
              const isActive = activeTab === item.id
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    isCollapsed && "justify-center px-2",
                  )}
                  onClick={() => {
                    setActiveTab(item.id)
                    if (window.innerWidth < 1024) setIsCollapsed(true)
                  }}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!isCollapsed && (
                    <>
                      <span className="flex-1 text-left">{item.label}</span>
                      {item.badge && item.badge > 0 && (
                        <Badge variant="destructive" className="h-5 min-w-5 px-1">
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </Button>
              )
            })}
          </nav>

          {/* Bottom Navigation */}
          <div className="border-t border-sidebar-border p-2 space-y-1">
           
            {bottomNavItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    isCollapsed && "justify-center px-2",
                  )}
                  onClick={() => {
                    setActiveTab(item.id)
                    if (window.innerWidth < 1024) setIsCollapsed(true)
                  }}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!isCollapsed && <span className="flex-1 text-left">{item.label}</span>}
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
