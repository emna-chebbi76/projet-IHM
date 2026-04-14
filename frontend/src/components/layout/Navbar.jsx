import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import '../../styles/navbar.css'

function Navbar() {
  const { user, role, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className='navbar'>
      <div className='navbar-container'>
        <Link to='/' className='navbar-brand'>
          Anonymous Platform
        </Link>
        <ul className='navbar-menu'>
          <li>
            <Link to='/'>Home</Link>
          </li>
          <li>
            <Link to='/create-post'>Create Post</Link>
          </li>
          <li>
            <Link to='/profile'>Profile</Link>
          </li>
          <li>
            <Link to='/notifications'>Notifications</Link>
          </li>
          <li>
            <Link to='/reports'>Reports</Link>
          </li>
          {role === 'moderateur' && (
            <li>
              <Link to='/moderateur'>Moderateur</Link>
            </li>
          )}
          {role === 'admin' && (
            <li>
              <Link to='/admin'>Admin</Link>
            </li>
          )}
          <li>
            <button onClick={handleLogout} className='logout-btn'>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
