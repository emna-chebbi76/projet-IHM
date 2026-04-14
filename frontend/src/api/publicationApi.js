import axiosInstance from './axios'

const publicationApi = {
  // Get all publications
  getAllPublications: (page = 1, limit = 10, category = null) => {
    const params = { page, limit }
    if (category) params.category = category
    return axiosInstance.get('/publications', { params })
  },

  // Get single publication
  getPublication: (id) =>
    axiosInstance.get(`/publications/${id}`),

  // Create publication
  createPublication: (data) =>
    axiosInstance.post('/publications', data),

  // Edit publication (before moderation approval)
  editPublication: (id, data) =>
    axiosInstance.put(`/publications/${id}`, data),

  // Delete publication
  deletePublication: (id) =>
    axiosInstance.delete(`/publications/${id}`),

  // Like/Unlike
  likePublication: (id) =>
    axiosInstance.post(`/publications/${id}/like`),

  unlikePublication: (id) =>
    axiosInstance.delete(`/publications/${id}/like`),

  // Get likes
  getLikes: (id) =>
    axiosInstance.get(`/publications/${id}/likes`),

  // Share
  sharePublication: (id) =>
    axiosInstance.post(`/publications/${id}/share`),

  // Get shares
  getShares: (id) =>
    axiosInstance.get(`/publications/${id}/shares`),

  // Get user publications
  getUserPublications: (userId, page = 1, limit = 10) =>
    axiosInstance.get(`/publications/user/${userId}`, {
      params: { page, limit },
    }),
}

export default publicationApi
