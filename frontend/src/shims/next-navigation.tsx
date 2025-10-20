import { useMemo } from 'react'
import { useNavigate, useLocation, useParams as rrUseParams } from 'react-router-dom'

export function useRouter() {
  const navigate = useNavigate()
  return {
    push: (url: string) => navigate(url),
    replace: (url: string) => navigate(url, { replace: true }),
    back: () => navigate(-1),
    refresh: () => window.location.reload(),
  }
}

export function usePathname() {
  const location = useLocation()
  return location.pathname
}

export function useSearchParams() {
  const location = useLocation()
  return useMemo(() => new URLSearchParams(location.search), [location.search])
}

export function useParams() {
  return rrUseParams() as Record<string, string>
}
