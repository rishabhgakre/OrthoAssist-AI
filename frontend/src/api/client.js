import axios from 'axios'

export const API_ORIGIN = import.meta.env.VITE_API_URL || ''

const api = axios.create({
  baseURL: API_ORIGIN ? API_ORIGIN : '/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('orthoassist_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('orthoassist_token')
      const path = window.location.pathname
      const isPublic = path === '/' || path.startsWith('/login') || path.startsWith('/signup') || path.startsWith('/learn')
      if (!isPublic) window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export function assetUrl(path) {
  if (!path) return null

  let clean = String(path).replace(/^\/+/, '')

  // Convert Docker filesystem path to public URL path
  clean = clean.replace(/^app\/uploads\//, 'uploads/')

  return API_ORIGIN ? `${API_ORIGIN}/${clean}` : `/${clean}`
}

export default api