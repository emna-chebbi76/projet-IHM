import axiosInstance from './axios'

const moderatorApi = {
  // Get pending publications for moderation
  getPendingPublications: (page = 1, limit = 10) =>
    axiosInstance.get('/moderator/pending', {
      params: { page, limit },
    }),

  // Get reports
  getReports: (page = 1, limit = 10, status = null) => {
    const params = { page, limit }
    if (status) params.status = status
    return axiosInstance.get('/moderator/reports', { params })
  },

  // Approve publication
  approvePublication: (id) =>
    axiosInstance.put(`/moderator/publications/${id}/approve`),

  // Reject publication
  rejectPublication: (id, reason) =>
    axiosInstance.put(`/moderator/publications/${id}/reject`, { reason }),

  // Resolve report
  resolveReport: (id, action, reason) =>
    axiosInstance.put(`/moderator/reports/${id}/resolve`, {
      action,
      reason,
    }),

  // Get moderation statistics
  getModerationStats: () =>
    axiosInstance.get('/moderator/stats'),

  // Get moderation activity log
  getActivityLog: (page = 1, limit = 20) =>
    axiosInstance.get('/moderator/activity-log', {
      params: { page, limit },
    }),
}

export default moderatorApi
