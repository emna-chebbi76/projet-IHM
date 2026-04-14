import axiosInstance from './axios'

const categoryApi = {
  // Get all categories
  getAllCategories: () =>
    axiosInstance.get('/categories'),

  // Get single category
  getCategory: (id) =>
    axiosInstance.get(`/categories/${id}`),

  // Get publications by category
  getPublicationsByCategory: (categoryId, page = 1, limit = 10) =>
    axiosInstance.get(`/categories/${categoryId}/publications`, {
      params: { page, limit },
    }),
}

export default categoryApi
