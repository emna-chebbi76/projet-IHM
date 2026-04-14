import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Home from '../pages/Home'
import CreatePost from '../pages/CreatePost'
import Profile from '../pages/Profile'
import Reports from '../pages/Reports'
import Admin from '../pages/Admin'
import ProtectedRoute from './ProtectedRoute'
import RoleRoute from './RoleRoute'

function AppRouter() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/create-post" element={<CreatePost />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/notifications" element={<div>Notifications Page (Placeholder)</div>} />
          <Route path="/reports" element={<Reports />} />
        </Route>

        {/* Role-based routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<RoleRoute roles={['moderateur']} />}>
            <Route path="/moderateur" element={<div>Moderateur Dashboard (Placeholder)</div>} />
          </Route>
          <Route element={<RoleRoute roles={['admin']} />}>
            <Route path="/admin" element={<Admin />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  )
}

export default AppRouter
