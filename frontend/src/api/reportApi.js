import axiosInstance from './axios'

const reportApi = {
  // Report a publication
  // payload: { publication: publicationId, raison: reason }
  reportPublication: (payload) =>
    axiosInstance.post('/reports', payload),

  // Get all reports (for moderators/admins)
  getAllReports: (page = 1, limit = 10, status = null) => {
    const params = { page, limit }
    if (status) params.status = status
    return axiosInstance.get('/reports', { params })
  },

  // Get user reports
  getUserReports: (page = 1, limit = 10) =>
    axiosInstance.get('/reports/user', {
      params: { page, limit },
    }),

  // Get report details
  getReport: (id) =>
    axiosInstance.get(`/reports/${id}`),

  // Escalate report
  escalateReport: (id, reason = '') =>
    axiosInstance.patch(`/reports/${id}/escalate`, { reason }),

  // Resolve report
  resolveReport: (id, reason = '') =>
    axiosInstance.patch(`/reports/${id}/resolve`, { reason }),
}

export default reportApi
