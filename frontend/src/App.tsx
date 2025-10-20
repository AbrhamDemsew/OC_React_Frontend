import React from 'react'
import AppRouter from './AppRouter'
import { ThemeProvider } from '@/components/theme-provider'
import "@/styles/globals.css";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <AppRouter />
    </ThemeProvider>
  )
}
