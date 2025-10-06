"use client";
import type React from "react"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "../globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Sidebar } from "@/components/student/sidebar"
import { useState } from "react"
import { Menu } from "lucide-react"

export default function StudentLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider defaultTheme="dark" storageKey="student-portal-theme">
          {/* Mobile menu button */}
          <button
            className="fixed top-4 left-4 z-50 p-2 rounded-md bg-background border shadow-lg lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar menu"
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="min-h-screen flex flex-col lg:flex-row">
            {/* Sidebar for desktop, overlay for mobile */}
            <div className="fixed top-0 left-0 h-screen w-[260px] z-40 hidden lg:block border-r bg-sidebar">
              <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            </div>
            <main className="flex-1 w-full lg:ml-[260px] min-h-screen overflow-y-auto">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
