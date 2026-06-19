import axios from 'axios'
import { getToken } from '../utils/auth'

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000',
})

/**
 * Request interceptor: Add JWT token to every request
 * 
 * Interview Point: Automatically attaches authentication token without
 * requiring manual header setup in every service call
 */
api.interceptors.request.use(
  (config) => {
    const token = getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    console.log('[api.interceptor.request]', config.method.toUpperCase(), config.url)
    return config
  },
  (error) => {
    console.error('[api.interceptor.request] Error:', error)
    return Promise.reject(error)
  }
)

/**
 * Response interceptor: Handle errors and log response status
 * 
 * Interview Point: Centralized error handling for all API responses
 */
api.interceptors.response.use(
  (response) => {
    console.log('[api.interceptor.response]', response.status, response.statusText)
    return response
  },
  (error) => {
    console.error('[api.interceptor.response.error]')
    if (error.response) {
      console.error('Status:', error.response.status)
      console.error('Data:', error.response.data)
    } else if (error.request) {
      console.error('No response received:', error.request)
    } else {
      console.error('Error:', error.message)
    }
    return Promise.reject(error)
  }
)

export default api
