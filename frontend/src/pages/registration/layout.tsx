import "@/styles/globals.css"
import { Suspense } from "react"
import { Outlet } from 'react-router-dom'

export default function RegistrationLayout({ children }: { children?: React.ReactNode } = {}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Outlet />
    </Suspense>
  )
}
