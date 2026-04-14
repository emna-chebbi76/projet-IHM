import axiosInstance from './axios'

const authApi = {
  // login: { email, motDePasse }
  login: (credentials) =>
    axiosInstance.post('/auth/login', credentials),

  // register: { nom, prenom, email, motDePasse }
  register: (payload) =>
    axiosInstance.post('/auth/register', payload),

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('role')
  },
}

export default authApi
