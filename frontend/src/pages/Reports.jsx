import { useState, useEffect } from 'react'
import Navbar from '../components/layout/Navbar'
import { useAuth } from '../context/AuthContext'
import reportApi from '../api/reportApi'
import '../styles/reports.css'

function Reports() {
  const { role } = useAuth()
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedReport, setSelectedReport] = useState(null)
  const [resolveReason, setResolveReason] = useState('')

  const isModeratorOrAdmin = role === 'moderateur' || role === 'admin'

  useEffect(() => {
    if (isModeratorOrAdmin) {
      fetchReports()
    } else {
      setLoading(false)
    }
  }, [isModeratorOrAdmin])

  const fetchReports = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await reportApi.getAllReports(1, 20)

      // Safe parsing
      let parsedReports = []

      if (Array.isArray(response.data)) {
        parsedReports = response.data
      } else if (Array.isArray(response.data.data)) {
        parsedReports = response.data.data
      } else if (Array.isArray(response.data.data?.reports)) {
        parsedReports = response.data.data.reports
      } else if (response.data.data && typeof response.data.data === 'object' && !Array.isArray(response.data.data)) {
        parsedReports = response.data.data.reports || []
      }

      setReports(Array.isArray(parsedReports) ? parsedReports : [])
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch reports')
      setReports([])
    } finally {
      setLoading(false)
    }
  }

  const handleResolve = async (reportId, action) => {
    try {
      if (action === 'escalate') {
        await reportApi.escalateReport(reportId, resolveReason)
      } else if (action === 'resolve') {
        await reportApi.resolveReport(reportId, resolveReason)
      }
      setResolveReason('')
      setSelectedReport(null)
      fetchReports()
      alert(`Report ${action} successfully`)
    } catch (err) {
      alert(err.response?.data?.message || `Failed to ${action} report`)
    }
  }

  if (!isModeratorOrAdmin) {
    return (
      <div>
        <Navbar />
        <div className='reports-page'>
          <div className='reports-container'>
            <h1>Reports</h1>
            <div className='user-message'>
              <p>Reports are managed by moderators and admins.</p>
              <p>If you see content that violates the platform rules, please report it directly.</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Navbar />
      <div className='reports-page'>
        <div className='reports-container'>
          <h1>Reports Management</h1>

          {error && <div className='error-message'>{error}</div>}

          {loading ? (
            <p>Loading reports...</p>
          ) : !Array.isArray(reports) || reports.length === 0 ? (
            <p>No reports at this time.</p>
          ) : (
            <div className='reports-list'>
              {reports.map((report) => (
                <div key={report._id} className='report-item'>
                  <div className='report-header'>
                    <h3>Report #{report._id?.substring(0, 8)}</h3>
                    <span className={`status-badge status-${report.statut || 'en_attente'}`}>
                      {report.statut === 'en_attente' && 'En Attente'}
                      {report.statut === 'en_cours' && 'En Cours'}
                      {report.statut === 'resolu' && 'Résolu'}
                      {!report.statut && 'En Attente'}
                    </span>
                  </div>

                  <div className='report-details'>
                    <div className='detail-row'>
                      <label>Publication:</label>
                      <span>
                        {typeof report.publication === 'object' && report.publication
                          ? report.publication?.titre || report.publication?._id || 'N/A'
                          : report.publication || 'N/A'}
                      </span>
                    </div>

                    <div className='detail-row'>
                      <label>Reported by:</label>
                      <span>
                        {typeof report.auteur === 'object' && report.auteur
                          ? report.auteur?.nom || report.auteur?.email || report.auteur?._id || 'N/A'
                          : report.auteur || 'N/A'}
                      </span>
                    </div>

                    <div className='detail-row'>
                      <label>Reason:</label>
                      <span>{report.raison || 'N/A'}</span>
                    </div>

                    {report.description && (
                      <div className='detail-row'>
                        <label>Description:</label>
                        <span>{report.description}</span>
                      </div>
                    )}
                  </div>

                  <div className='report-actions'>
                    {report.statut === 'resolu' ? (
                      <p className='resolved-text'>This report has been resolved.</p>
                    ) : (
                      <>
                        <button
                          onClick={() => setSelectedReport(report._id)}
                          className='btn-action resolve-btn'
                        >
                          Resolve
                        </button>
                        <button
                          onClick={() => handleResolve(report._id, 'escalate')}
                          className='btn-action escalate-btn'
                        >
                          Escalate
                        </button>
                      </>
                    )}
                  </div>

                  {selectedReport === report._id && (
                    <div className='resolve-form'>
                      <textarea
                        value={resolveReason}
                        onChange={(e) => setResolveReason(e.target.value)}
                        placeholder='Enter resolution reason'
                        rows={3}
                      />
                      <div className='form-actions'>
                        <button
                          onClick={() => handleResolve(report._id, 'resolve')}
                          className='btn-submit'
                        >
                          Confirm Resolve
                        </button>
                        <button
                          onClick={() => {
                            setSelectedReport(null)
                            setResolveReason('')
                          }}
                          className='btn-cancel-form'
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
      </div>
    </div>
  )
}

export default Reports
