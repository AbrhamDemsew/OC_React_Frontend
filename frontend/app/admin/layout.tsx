import type { ReactNode } from "react"
import { usePathname } from "next/navigation"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { ThemeProvider } from "@/components/theme-provider"
import "../globals.css"

export default function AdminLayout({ children }: { children: ReactNode }) {
  // Get the current path to highlight the active sidebar item
  const pathname = typeof window !== "undefined" ? window.location.pathname : ""
  return (
    <div className="flex min-h-screen">
      <AdminSidebar activePath={pathname} />
      <main className="flex-1 lg:ml-64 transition-all duration-300">
        <div className="container mx-auto px-6 py-8">
          {children}
        </div>
      </main>
    </div>
  )
}
