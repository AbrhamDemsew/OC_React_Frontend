import React, { Suspense, useMemo } from 'react'
import { usePathname } from '@/src/shims/next-navigation'
import HomePage from '@/app/page'
import { Loader2 } from 'lucide-react'

// Map routes to lazy imports
function getLazyComponent(pathname: string) {
  // exact mappings for main dashboards and root
  switch (true) {
    case pathname === '/' || pathname === '':
      return React.lazy(async () => ({ default: HomePage }))
    case pathname === '/student' || pathname === '/student/dashboard':
      return React.lazy(() => import('@/app/student/dashboard/page'))
    case pathname === '/teacher' || pathname === '/teacher/dashboard':
      return React.lazy(() => import('@/app/teacher/dashboard/page'))
    case pathname === '/admin' || pathname === '/admin/dashboard':
      return React.lazy(() => import('@/app/admin/dashboard/page'))
    case pathname === '/finance' || pathname === '/finance/dashboard':
      return React.lazy(() => import('@/app/finance/dashboard/page'))
    case pathname === '/registration':
      return React.lazy(() => import('@/app/registration/page'))
    case pathname === '/registrial':
      return React.lazy(() => import('@/app/registrial/page'))
    default:
      // fallback to HomePage for unknown routes
      return React.lazy(async () => ({ default: HomePage }))
  }
}

export default function Router() {
  const pathname = usePathname()

  const LazyComp = useMemo(() => getLazyComponent(pathname), [pathname])

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <LazyComp />
    </Suspense>
  )
}
