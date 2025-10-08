"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Bell,
  FileText,
  Settings,
  User,
  LogOut,
  DollarSign,
  Receipt,
  X,
  Menu,
  UserPlus,
  Calendar,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { logout } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { DashboardHeader } from "@/components/finance/dashboard-header";
import Image from "next/image";

const navigation = [
  { name: "Overview", href: "/finance/dashboard", icon: LayoutDashboard },
  { name: "Registration Fees", href: "/finance/dashboard/registration-fees", icon: UserPlus },
  { name: "Monthly Fees", href: "/finance/dashboard/monthly-fees", icon: Calendar },
  { name: "Payment Tracking", href: "/finance/dashboard/tracking", icon: DollarSign, badge: 3 },
  { name: "Send Notification", href: "/finance/dashboard/notifications", icon: Bell, badge: 3 },
  { name: "Payment History", href: "/finance/dashboard/history", icon: Receipt },
  { name: "Reports", href: "/finance/dashboard/reports", icon: FileText },
  { name: "Fee Settings", href: "/finance/dashboard/settings/fees", icon: Settings },
]

const bottomNavigation = [
  { name: "Profile", href: "/finance/dashboard/profile", icon: User },
  { name: "Settings", href: "/finance/dashboard/settings", icon: Settings },
]

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300",
          isSidebarOpen ? "w-64" : "w-0 overflow-hidden",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full overflow-hidden bg-sidebar-primary">
              <Image
              src="/OIP.webp"
              alt="Oromia college Logo"
              width={40}
              height={40}
              className="rounded-full object-cover"
              />
            </div>
            <h1 className="text-lg font-semibold">Finance Office</h1>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Bottom Navigation */}
        <div className="border-t border-sidebar-border p-3">
          <div className="space-y-1">
            {bottomNavigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
            <button
              className="flex w-full items-center gap-3 rounded-lg bg-red-900/50 px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-900"
              onClick={() => {
                logout()
                // navigate to the login page after clearing session
                if (typeof window !== "undefined") window.location.href = "/"
              }}
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader />

        <div className="flex-1 overflow-y-auto">
          {!isSidebarOpen && (
            <Button variant="outline" size="sm" className="m-4 bg-transparent" onClick={() => setIsSidebarOpen(true)}>
              <Menu className="mr-2 h-4 w-4" />
              Open Sidebar
            </Button>
          )}
          {children}
        </div>
      </main>
    </div>
  )
}
