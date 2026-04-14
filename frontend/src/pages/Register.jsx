import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/auth.css'

function Register() {
  const [nom, setNom] = useState('')
  const [prenom, setPrenom] = useState('')
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await register({ nom, prenom, email, motDePasse })
      navigate('/login')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='auth-container'>
      <div className='auth-card'>
        <h1>Register</h1>
        {error && <div className='error-message'>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className='form-group'>
            <label htmlFor='nom'>Last Name</label>
            <input
              id='nom'
              type='text'
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              required
            />
          </div>
          <div className='form-group'>
            <label htmlFor='prenom'>First Name</label>
            <input
              id='prenom'
              type='text'
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
              required
            />
          </div>
          <div className='form-group'>
            <label htmlFor='email'>Email</label>
            <input
              id='email'
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className='form-group'>
            <label htmlFor='motDePasse'>Password</label>
            <input
              id='motDePasse'
              type='password'
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              required
            />
          </div>
          <button type='submit' disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className='auth-link'>
          Already have an account? <Link to='/login'>Login here</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
