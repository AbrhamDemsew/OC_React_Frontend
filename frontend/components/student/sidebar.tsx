"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, BookOpen, ClipboardList, FileText, FileEdit, User, Settings, Power } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: GraduationCap, href: "/student/dashboard" },
  { id: "courses", label: "Courses", icon: BookOpen, href: "/student/courses" },
  { id: "grades", label: "Grades", icon: ClipboardList, href: "/student/grades" },
  { id: "transcript", label: "Transcript", icon: FileText, href: "/student/transcript" },
  { id: "registration", label: "Registration", icon: FileEdit, href: "/student/registration" },
];

const bottomNavItems = [
  { id: "profile", label: "Profile", icon: User, href: "/student/profile" },
  { id: "settings", label: "Settings", icon: Settings, href: "/student/settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  // Logout handler for student portal
  const handleLogout = () => {
    document.cookie = "student-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    localStorage.removeItem("currentUser");
    window.location.href = "/";
  };

  return (
    <aside className="h-screen border-r bg-sidebar min-w-[220px] max-w-xs flex flex-col">
      <div className="flex items-center gap-2 h-16 px-4 border-b">
        <GraduationCap className="h-6 w-6 text-sidebar-primary-foreground" />
        <span className="font-bold text-lg text-sidebar-foreground">Student Portal</span>
      </div>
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
  );
}
