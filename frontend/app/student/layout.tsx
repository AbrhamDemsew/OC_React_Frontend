import type React from "react"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "../globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Sidebar } from "@/components/student/sidebar"

export default function StudentLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider defaultTheme="dark" storageKey="student-portal-theme">
          <div className="grid min-h-screen" style={{ gridTemplateColumns: '260px 1fr' }}>
            <Sidebar />
            <main className="w-full">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
