import axiosInstance from './axios'

const notificationApi = {
  // Get all notifications
  getNotifications: (page = 1, limit = 10) =>
    axiosInstance.get('/notifications', {
      params: { page, limit },
    }),

  // Get unread notifications count
  getUnreadCount: () =>
    axiosInstance.get('/notifications/unread/count'),

  // Mark notification as read
  markAsRead: (id) =>
    axiosInstance.put(`/notifications/${id}/read`),

  // Mark all as read
  markAllAsRead: () =>
    axiosInstance.put('/notifications/mark-all-read'),

  // Delete notification
  deleteNotification: (id) =>
    axiosInstance.delete(`/notifications/${id}`),

  // Delete all notifications
  deleteAllNotifications: () =>
    axiosInstance.delete('/notifications'),
}

export default notificationApi
