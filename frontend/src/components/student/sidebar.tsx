"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, BookOpen, ClipboardList, FileText, FileEdit, User, Settings, Power } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import Image from "next/image";

// Sidebar items as per Figma sidebar.png
const navItems = [
  { id: "dashboard", label: "Dashboard", icon: GraduationCap, href: "/student/dashboard" },
  { id: "profile", label: "Student Profile", icon: User, href: "/student/profile" },
  { id: "history", label: "Academic History", icon: FileText, href: "/student/academic" },
  { id: "curriculum", label: "Curriculum", icon: BookOpen, href: "/student/curriculum" },
  { id: "audit", label: "Course Audit", icon: ClipboardList, href: "/student/course_audit" },
  { id: "payment", label: "Check Payment", icon: FileEdit, href: "/student/check_payment" },
];

// Only settings at the bottom, logout is separate
const bottomNavItems = [
  { id: "settings", label: "Settings", icon: Settings, href: "/student/settings" },
];

export function Sidebar({ isOpen = false, onClose }: { isOpen?: boolean; onClose?: () => void }) {
  const pathname = usePathname();

  // Logout handler for student portal
  const handleLogout = () => {
    document.cookie = "student-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    localStorage.removeItem("currentUser");
    window.location.href = "/";
  };

  const sidebarBase = "h-screen border-r bg-sidebar min-w-[220px] max-w-xs flex flex-col transition-transform duration-300 z-40";

  return (
    <>
      {/* Mobile overlay and sidebar */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
            onClick={onClose}
            aria-label="Close sidebar overlay"
          />
          <aside
            className={`${sidebarBase} fixed top-0 left-0 translate-x-0 lg:hidden`}
            style={{ width: 260 }}
          >
            <div className="flex items-center h-16 px-4 border-b justify-between">
                <div className="flex items-center gap-2 w-full">
                <Image  src="/OIP.webp" alt="Oromia collage Logo" width={50} height={50} className="rounded-full object-cover" />
                <span className="font-bold text-lg text-sidebar-foreground w-full text-center block mx-auto">
                  Student Portal
                </span>
                </div>
              {onClose && (
                <button
                  className="lg:hidden p-2 rounded-md hover:bg-muted ml-2"
                  onClick={onClose}
                  aria-label="Close sidebar"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              )}
            </div>
            {/* ...nav and bottomNavItems as before... */}
            <nav className="flex-1 p-2 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Button
                    asChild
                    key={item.id}
                    variant={isActive ? "default" : "ghost"}
                    className={cn(
                      "w-full justify-start gap-3",
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}
                  >
                    <Link href={item.href}>
                      <>
                        <Icon className="h-5 w-5 shrink-0" />
                        <span className="flex-1 text-left">{item.label}</span>
                      </>
                    </Link>
                  </Button>
                );
              })}
            </nav>
            <div className="border-t p-2 space-y-1">
              {bottomNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Button
                    asChild
                    key={item.id}
                    variant={isActive ? "default" : "ghost"}
                    className={cn(
                      "w-full justify-start gap-3",
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}
                  >
                    <Link href={item.href}>
                      <>
                        <Icon className="h-5 w-5 shrink-0" />
                        <span className="flex-1 text-left">{item.label}</span>
                      </>
                    </Link>
                  </Button>
                );
              })}
              <Button
                variant="destructive"
                className="w-full justify-start gap-3 mt-2"
                onClick={handleLogout}
              >
                <Power className="h-5 w-5 shrink-0" />
                <span className="flex-1 text-left">Logout</span>
              </Button>
              <div className="mt-4 flex justify-center">
                <ThemeToggle />
              </div>
            </div>
          </aside>
        </>
      )}
      {/* Sidebar for desktop (always visible and fixed) */}
      <aside
        className={`${sidebarBase} hidden lg:flex lg:fixed lg:top-0 lg:left-0 lg:translate-x-0`}
        style={{ width: 260 }}
        aria-hidden={isOpen ? "true" : "false"}
      >
        <div className="flex items-center h-16 px-4 border-b justify-between">
          <div className="flex items-center gap-2 w-full rounded">
            <Image src="/OIP.webp" alt="Oromia collage Logo" width={50} height={50} className="rounded-full object-cover" />
            <span className="font-bold text-lg text-sidebar-foreground w-full text-center block mx-auto">
              Student Portal
            </span>
          </div>
        </div>
        {/* ...nav and bottomNavItems as before... */}
        <nav className="flex-1 p-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link href={item.href} key={item.id} className="block">
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="flex-1 text-left">{item.label}</span>
                </Button>
              </Link>
            );
          })}
        </nav>
        <div className="border-t p-2 space-y-1">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link href={item.href} key={item.id} className="block">
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="flex-1 text-left">{item.label}</span>
                </Button>
              </Link>
            );
          })}
          <Button
            variant="destructive"
            className="w-full justify-start gap-3 mt-2"
            onClick={handleLogout}
          >
            <Power className="h-5 w-5 shrink-0" />
            <span className="flex-1 text-left">Logout</span>
          </Button>
          <div className="mt-4 flex justify-center">
          </div>
        </div>
      </aside>
    </>
  );
}