import "@/styles/globals.css"
import { Outlet } from 'react-router-dom'

export default function FinanceLayout({ children }: { children?: React.ReactNode } = {}) {
  return (
    <div className="min-h-screen bg-background">
      <main className="lg:ml-[260px]">
        <div className="px-4 py-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
