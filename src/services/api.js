import axios from 'axios'

// Configure your API base URL here
// For development with Express backend running on localhost:3000
// For production, update this to your deployed backend URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true // For session cookies
})

// Request interceptor for adding auth token if needed
apiClient.interceptors.request.use(
  config => {
    const userId = sessionStorage.getItem('userId')
    if (userId) {
      config.headers['X-User-Id'] = userId
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// Response interceptor for handling errors globally
apiClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Unauthorized - clear session and redirect to login
      sessionStorage.removeItem('userId')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default {
  // Auth endpoints
  login(credentials) {
    return apiClient.post('/login', credentials)
  },
  
  register(userData) {
    return apiClient.post('/register', userData)
  },
  
  logout() {
    return apiClient.get('/logout')
  },
  
  getUsername() {
    return apiClient.get('/get-username')
  },
  
  // Cat preferences endpoints
  submitCatPreferences(preferences) {
    return apiClient.post('/cat-preferences', preferences)
  },
  
  // Recommendations endpoints
  getRecommendedCatsUser() {
    return apiClient.get('/recommended-cats-user')
  },
  
  getRecommendedCatsCat() {
    return apiClient.get('/recommended-cats-cat')
  },
  
  // Rating endpoint
  submitRating(ratingData) {
    return apiClient.post('/rating', ratingData)
  },
  
  // Cat image endpoint
  getCatImage(catId) {
    return `${API_BASE_URL}/cat-image/${catId}`
  }
}
