import { useState, useEffect } from 'react'
import Navbar from '../components/layout/Navbar'
import adminApi from '../api/adminApi'
import '../styles/admin.css'

function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedUser, setSelectedUser] = useState(null)
  const [suspendReason, setSuspendReason] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    setError('')
    try {
      const [statsResponse, usersResponse, reportsResponse] = await Promise.all([
        adminApi.getPlatformStats(),
        adminApi.getUsers(1, 10),
        adminApi.getReportsOverview(1, 10),
      ])

      // Parse stats
      let statsData = null
      if (statsResponse.data?.data) {
        statsData = statsResponse.data.data
      } else if (statsResponse.data) {
        statsData = statsResponse.data
      }
      setStats(statsData)

      // Parse users
      let usersData = []
      if (Array.isArray(usersResponse.data)) {
        usersData = usersResponse.data
      } else if (Array.isArray(usersResponse.data.data)) {
        usersData = usersResponse.data.data
      } else if (usersResponse.data.data?.users) {
        usersData = usersResponse.data.data.users
      }
      setUsers(Array.isArray(usersData) ? usersData : [])

      // Parse reports
      let reportsData = []
      if (Array.isArray(reportsResponse.data)) {
        reportsData = reportsResponse.data
      } else if (Array.isArray(reportsResponse.data.data)) {
        reportsData = reportsResponse.data.data
      } else if (reportsResponse.data.data?.reports) {
        reportsData = reportsResponse.data.data.reports
      }
      setReports(Array.isArray(reportsData) ? reportsData : [])
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch admin data')
    } finally {
      setLoading(false)
    }
  }

  const handleSuspendUser = async (userId) => {
    if (!suspendReason.trim()) {
      alert('Please provide a suspension reason')
      return
    }

    try {
      await adminApi.suspendUser(userId, suspendReason)
      fetchData()
      setSelectedUser(null)
      setSuspendReason('')
      alert('User suspended successfully')
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to suspend user')
    }
  }

  const handleUnsuspendUser = async (userId) => {
    try {
      await adminApi.unsuspendUser(userId)
      fetchData()
      alert('User unsuspended successfully')
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to unsuspend user')
    }
  }

  return (
    <div>
      <Navbar />
      <div className='admin-page'>
        <div className='admin-container'>
          <h1>Admin Dashboard</h1>

          {error && <div className='error-message'>{error}</div>}

          {loading ? (
            <p>Loading admin data...</p>
          ) : (
            <>
              {stats && (
                <div className='stats-grid'>
                  <div className='stat-card'>
                    <h3>Total Users</h3>
                    <p className='stat-value'>{stats.totalUsers || 0}</p>
                  </div>
                  <div className='stat-card'>
                    <h3>Total Publications</h3>
                    <p className='stat-value'>{stats.totalPublications || 0}</p>
                  </div>
                  <div className='stat-card'>
                    <h3>Active Reports</h3>
                    <p className='stat-value'>{stats.activeReports || 0}</p>
                  </div>
                  <div className='stat-card'>
                    <h3>Suspended Users</h3>
                    <p className='stat-value'>{stats.suspendedUsers || 0}</p>
                  </div>
                </div>
              )}

              <div className='admin-section'>
                <h2>Recent Users</h2>
                {users.length === 0 ? (
                  <p>No users found.</p>
                ) : (
                  <div className='users-table'>
                    <div className='table-header'>
                      <div>Name</div>
                      <div>Email</div>
                      <div>Role</div>
                      <div>Status</div>
                      <div>Actions</div>
                    </div>
                    {users.map((user) => (
                      <div key={user._id} className='table-row'>
                        <div>{user.nom || user.name || 'N/A'}</div>
                        <div>{user.email || 'N/A'}</div>
                        <div className='role-badge'>{user.role || 'user'}</div>
                        <div className={`status ${user.suspended ? 'suspended' : 'active'}`}>
                          {user.suspended ? 'Suspended' : 'Active'}
                        </div>
                        <div className='actions'>
                          {user.suspended ? (
                            <button
                              onClick={() => handleUnsuspendUser(user._id)}
                              className='btn-unsuspend'
                            >
                              Unsuspend
                            </button>
                          ) : (
                            <button
                              onClick={() => setSelectedUser(user._id)}
                              className='btn-suspend'
                            >
                              Suspend
                            </button>
                          )}
                        </div>

                        {selectedUser === user._id && (
                          <div className='suspend-form'>
                            <textarea
                              value={suspendReason}
                              onChange={(e) => setSuspendReason(e.target.value)}
                              placeholder='Suspension reason'
                              rows={2}
                            />
                            <div className='form-actions'>
                              <button
                                onClick={() => handleSuspendUser(user._id)}
                                className='btn-submit'
                              >
                                Confirm Suspend
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedUser(null)
                                  setSuspendReason('')
                                }}
                                className='btn-cancel'
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className='admin-section'>
                <h2>Active Reports</h2>
                {reports.length === 0 ? (
                  <p>No reports found.</p>
                ) : (
                  <div className='reports-list'>
                    {reports.map((report) => (
                      <div key={report._id} className='report-item'>
                        <div className='report-info'>
                          <h4>Report #{report._id?.substring(0, 8)}</h4>
                          <p>
                            <strong>Status:</strong>{' '}
                            {report.statut === 'en_attente' && 'En Attente'}
                            {report.statut === 'en_cours' && 'En Cours'}
                            {report.statut === 'resolu' && 'Résolu'}
                          </p>
                          <p>
                            <strong>Reason:</strong> {report.raison || 'N/A'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
