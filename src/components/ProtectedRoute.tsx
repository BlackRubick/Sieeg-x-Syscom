import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import type { Role } from '../types'

export function ProtectedRoute({ allowedRoles }: { allowedRoles?: Role[] }) {
  const { session } = useAppStore()
  const location = useLocation()

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (allowedRoles && !allowedRoles.includes(session.role)) {
    return <Navigate to={session.role === 'admin' ? '/admin' : '/catalogo'} replace />
  }

  return <Outlet />
}