import axiosInstance from './axios'

const userApi = {
  // Get user profile
  getUserProfile: (userId) =>
    axiosInstance.get(`/users/${userId}`),

  // Get current user profile
  getCurrentUserProfile: () =>
    axiosInstance.get('/users/profile'),

  // Update user profile
  updateUserProfile: (data) =>
    axiosInstance.put('/users/profile', data),

  // Change password
  changePassword: (currentPassword, newPassword) =>
    axiosInstance.post('/users/change-password', {
      currentPassword,
      newPassword,
    }),

  // Get user publications
  getUserPublications: (userId) =>
    axiosInstance.get(`/users/${userId}/publications`),

  // Get user statistics
  getUserStats: (userId) =>
    axiosInstance.get(`/users/${userId}/stats`),
}

export default userApi
