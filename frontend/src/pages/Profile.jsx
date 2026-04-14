import { useState, useEffect } from 'react'
import Navbar from '../components/layout/Navbar'
import userApi from '../api/userApi'
import '../styles/profile.css'

function Profile() {
  const [user, setUser] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
  })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await userApi.getCurrentUserProfile()

      // Safe parsing
      let userData = null

      if (response.data && response.data.data) {
        userData = response.data.data
      } else if (response.data) {
        userData = response.data
      }

      if (userData) {
        setUser(userData)
        setFormData({
          nom: userData.nom || '',
          prenom: userData.prenom || '',
          email: userData.email || '',
        })
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = async () => {
    setError('')
    setSuccess('')

    try {
      await userApi.updateUserProfile({
        nom: formData.nom,
        prenom: formData.prenom,
        email: formData.email,
      })

      setSuccess('Profile updated successfully')
      setIsEditing(false)
      fetchProfile()

      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile')
    }
  }

  return (
    <div>
      <Navbar />
      <div className='profile-page'>
        <div className='profile-container'>
          <h1>My Profile</h1>

          {error && <div className='error-message'>{error}</div>}
          {success && <div className='success-message'>{success}</div>}

          {loading ? (
            <p>Loading profile...</p>
          ) : user ? (
            <div className='profile-card'>
              <div className='profile-section'>
                <div className='profile-field'>
                  <label>First Name (Prénom)</label>
                  {isEditing ? (
                    <input
                      type='text'
                      name='prenom'
                      value={formData.prenom}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <p>{user.prenom || 'N/A'}</p>
                  )}
                </div>

                <div className='profile-field'>
                  <label>Last Name (Nom)</label>
                  {isEditing ? (
                    <input
                      type='text'
                      name='nom'
                      value={formData.nom}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <p>{user.nom || 'N/A'}</p>
                  )}
                </div>

                <div className='profile-field'>
                  <label>Email</label>
                  {isEditing ? (
                    <input
                      type='email'
                      name='email'
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <p>{user.email || 'N/A'}</p>
                  )}
                </div>

                {user.role && (
                  <div className='profile-field'>
                    <label>Role</label>
                    <p className='role-badge'>{user.role}</p>
                  </div>
                )}
              </div>

              <div className='profile-actions'>
                {isEditing ? (
                  <>
                    <button onClick={handleSave} className='btn-save'>
                      Save Changes
                    </button>
                    <button
                      onClick={() => {
                        setIsEditing(false)
                        setFormData({
                          nom: user.nom || '',
                          prenom: user.prenom || '',
                          email: user.email || '',
                        })
                      }}
                      className='btn-cancel'
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button onClick={() => setIsEditing(true)} className='btn-edit'>
                    Edit Profile
                  </button>
                )}
              </div>
            </div>
          ) : (
            <p>Unable to load profile</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile
