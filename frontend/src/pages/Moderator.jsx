import { useState, useEffect } from 'react'
import Navbar from '../components/layout/Navbar'
import moderatorApi from '../api/moderatorApi'
import '../styles/moderator.css'

function ModeratorDashboard() {
  const [pendingPublications, setPendingPublications] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [approving, setApproving] = useState(null)
  const [rejectReason, setRejectReason] = useState('')
  const [selectedReject, setSelectedReject] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    setError('')
    try {
      const [pubResponse, statsResponse] = await Promise.all([
        moderatorApi.getPendingPublications(1, 10),
        moderatorApi.getModerationStats(),
      ])

      // Parse publications
      let publications = []
      if (Array.isArray(pubResponse.data)) {
        publications = pubResponse.data
      } else if (Array.isArray(pubResponse.data.data)) {
        publications = pubResponse.data.data
      } else if (pubResponse.data.data?.publications) {
        publications = pubResponse.data.data.publications
      }

      setPendingPublications(Array.isArray(publications) ? publications : [])

      // Parse stats
      let statsData = null
      if (statsResponse.data?.data) {
        statsData = statsResponse.data.data
      } else if (statsResponse.data) {
        statsData = statsResponse.data
      }

      setStats(statsData)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch moderator data')
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (publicationId) => {
    setApproving(publicationId)
    try {
      await moderatorApi.approvePublication(publicationId)
      fetchData()
      alert('Publication approved')
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to approve publication')
    } finally {
      setApproving(null)
    }
  }

  const handleReject = async (publicationId) => {
    if (!rejectReason.trim()) {
      alert('Please provide a rejection reason')
      return
    }

    try {
      await moderatorApi.rejectPublication(publicationId, rejectReason)
      fetchData()
      setSelectedReject(null)
      setRejectReason('')
      alert('Publication rejected')
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to reject publication')
    }
  }

  return (
    <div>
      <Navbar />
      <div className='moderator-page'>
        <div className='moderator-container'>
          <h1>Moderator Dashboard</h1>

          {error && <div className='error-message'>{error}</div>}

          {loading ? (
            <p>Loading moderator data...</p>
          ) : (
            <>
              {stats && (
                <div className='stats-section'>
                  <div className='stat-card'>
                    <h3>Pending Publications</h3>
                    <p className='stat-value'>{stats.pendingCount || 0}</p>
                  </div>
                  <div className='stat-card'>
                    <h3>Approved</h3>
                    <p className='stat-value'>{stats.approvedCount || 0}</p>
                  </div>
                  <div className='stat-card'>
                    <h3>Rejected</h3>
                    <p className='stat-value'>{stats.rejectedCount || 0}</p>
                  </div>
                </div>
              )}

              <div className='moderation-section'>
                <h2>Pending Publications</h2>

                {pendingPublications.length === 0 ? (
                  <p>No pending publications.</p>
                ) : (
                  <div className='publications-list'>
                    {pendingPublications.map((pub) => (
                      <div key={pub._id} className='publication-item'>
                        <div className='pub-header'>
                          <h3>{pub.titre || 'Untitled'}</h3>
                          <span className='pub-date'>
                            {pub.createdAt && new Date(pub.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <div className='pub-content'>
                          <p>{pub.contenu?.substring(0, 150) || 'N/A'}...</p>
                        </div>

                        <div className='pub-actions'>
                          <button
                            onClick={() => handleApprove(pub._id)}
                            disabled={approving === pub._id}
                            className='btn-approve'
                          >
                            {approving === pub._id ? 'Approving...' : 'Approve'}
                          </button>
                          <button
                            onClick={() => setSelectedReject(pub._id)}
                            className='btn-reject'
                          >
                            Reject
                          </button>
                        </div>

                        {selectedReject === pub._id && (
                          <div className='reject-form'>
                            <textarea
                              value={rejectReason}
                              onChange={(e) => setRejectReason(e.target.value)}
                              placeholder='Rejection reason'
                              rows={3}
                            />
                            <div className='form-actions'>
                              <button
                                onClick={() => handleReject(pub._id)}
                                className='btn-submit'
                              >
                                Confirm Reject
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedReject(null)
                                  setRejectReason('')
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
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default ModeratorDashboard
