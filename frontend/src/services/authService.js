import api from './api'

/**
 * Register a new user
 * POST /api/auth/register
 * Expected body: { email, password, full_name }
 * Returns: { id, email, full_name }
 * 
 * Interview Point: Service layer wraps API calls with error logging
 */
export function registerUser(data) {
  console.log('[authService.registerUser] Sending request:', { email: data.email, full_name: data.full_name })
  return api.post('/api/auth/register', data)
    .then((response) => {
      console.log('[authService.registerUser] Success:', response.data)
      return response
    })
    .catch((err) => {
      console.error('[authService.registerUser] Error occurred')
      console.error('Status:', err.response?.status)
      console.error('Status text:', err.response?.statusText)
      console.error('Data:', err.response?.data)
      console.error('Full error:', err)
      throw err
    })
}

/**
 * Login user and get JWT token
 * POST /api/auth/login
 * Expected body: { email, password }
 * Returns: { access_token, token_type }
 */
export function loginUser(data) {
  console.log('[authService.loginUser] Sending request:', { email: data.email })
  return api.post('/api/auth/login', data)
    .then((response) => {
      console.log('[authService.loginUser] Success:', response.data)
      return response
    })
    .catch((err) => {
      console.error('[authService.loginUser] Error occurred')
      console.error('Status:', err.response?.status)
      console.error('Data:', err.response?.data)
      console.error('Full error:', err)
      throw err
    })
}
