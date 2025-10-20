import type React from "react"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "@/styles/globals.css"
import { Suspense } from "react"
import { Outlet } from 'react-router-dom'

// Root layout adapted from Next -> React: keep ThemeProvider and global CSS,
// but render an Outlet for nested routes instead of html/body wrappers.
export default function RootLayout({ children }: { children?: React.ReactNode } = {}) {
  return (
    <div className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
      <Suspense fallback={null}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Outlet />
        </ThemeProvider>
      </Suspense>
      <Analytics />
    </div>
  )
}
