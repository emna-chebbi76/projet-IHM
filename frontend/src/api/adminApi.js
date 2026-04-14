import axiosInstance from './axios'

const adminApi = {
  // Get all users
  getUsers: (page = 1, limit = 10, role = null) => {
    const params = { page, limit }
    if (role) params.role = role
    return axiosInstance.get('/admin/users', { params })
  },

  // Get user details
  getUserDetails: (userId) =>
    axiosInstance.get(`/admin/users/${userId}`),

  // Update user role
  updateUserRole: (userId, role) =>
    axiosInstance.put(`/admin/users/${userId}/role`, { role }),

  // Suspend user
  suspendUser: (userId, reason) =>
    axiosInstance.put(`/admin/users/${userId}/suspend`, { reason }),

  // Unsuspend user
  unsuspendUser: (userId) =>
    axiosInstance.put(`/admin/users/${userId}/unsuspend`),

  // Get platform statistics
  getPlatformStats: () =>
    axiosInstance.get('/admin/stats'),

  // Get reports overview
  getReportsOverview: (page = 1, limit = 10) =>
    axiosInstance.get('/admin/reports', {
      params: { page, limit },
    }),

  // Get system logs
  getSystemLogs: (page = 1, limit = 20) =>
    axiosInstance.get('/admin/logs', {
      params: { page, limit },
    }),

  // Manage categories
  getCategories: () =>
    axiosInstance.get('/admin/categories'),

  createCategory: (data) =>
    axiosInstance.post('/admin/categories', data),

  updateCategory: (id, data) =>
    axiosInstance.put(`/admin/categories/${id}`, data),

  deleteCategory: (id) =>
    axiosInstance.delete(`/admin/categories/${id}`),
}

export default adminApi
