import type { ReactNode } from "react"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHeader } from "@/components/admin/admin-header"
import { mockAdminProfile } from "@/lib/mock-data"
import { useRouter } from "next/navigation"
import { usePathname } from "next/navigation"
import "@/styles/globals.css"
import { Outlet } from 'react-router-dom'

export default function AdminLayout({ children }: { children?: ReactNode } = {}) {
  // Use reactive pathname from shim so sidebar highlights update on route change
  const pathname = (usePathname && usePathname()) || (typeof window !== "undefined" ? window.location.pathname : "")
  const router = useRouter()

  const handleLogout = () => {
    document.cookie = "admin-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    localStorage.removeItem("currentUser");
    router.push("/");
  }
  return (
    <div className="flex min-h-screen">
      <AdminSidebar activePath={pathname} />
      <div className="flex-1 flex flex-col">
        <AdminHeader profile={mockAdminProfile} onLogout={handleLogout} />
      <main className="flex-1 lg:ml-64 transition-all duration-300 pt-16">
        <div className="container mx-auto px-6 py-8">
          <Outlet />
        </div>
      </main>
      </div>
    </div>
  )
}
