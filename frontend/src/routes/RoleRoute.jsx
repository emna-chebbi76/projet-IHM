import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function RoleRoute({ roles }) {
  const { user, role, loading } = useAuth()

  if (loading) {
    return <div>Loading...</div>
  }

  // Check if user has one of the required roles
  const userRole = role || user?.role
  if (!userRole || !roles.includes(userRole)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default RoleRoute
