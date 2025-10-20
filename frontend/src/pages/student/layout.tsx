"use client";
import type React from "react"
import "@/styles/globals.css"
import { Sidebar } from "@/components/student/sidebar"
import { useState } from "react"
import { Menu } from "lucide-react"
import { Outlet } from 'react-router-dom'

export default function StudentLayout({
  children,
}: Readonly<{
  children?: React.ReactNode
}> = {}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <>
      {/* Mobile menu button (hidden while sidebar overlay is open) */}
      {!sidebarOpen && (
        <button
          className="fixed top-4 left-4 z-50 p-2 rounded-md bg-background border shadow-lg lg:hidden"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open sidebar menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      )}
      <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Sidebar (component handles both desktop and mobile rendering) */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        {/* When sidebar is fixed on lg and up, add left padding to main so content is visible */}
        <main className="flex-1 w-full min-h-screen overflow-y-auto lg:pl-[260px]">
          <Outlet />
        </main>
      </div>
    </>
  )
}
