import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../services/authService'
import { setToken } from '../utils/auth'
import Alert from '../components/Alert'

/**
 * Login Page - Professional Login Form
 * 
 * Design Pattern:
 * - Centered auth card
 * - Modern input fields and button styles
 * - Smooth loading state
 * - Success/Error alert messages
 * 
 * Interview Point: Shows a clean auth page with user feedback
 */

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setMessage('')
    setMessageType('')
    setLoading(true)

    try {
      const response = await loginUser({ email, password })
      const token = response.data.access_token
      setToken(token)
      setMessage('Login successful! Redirecting to dashboard...')
      setMessageType('success')
      setTimeout(() => navigate('/dashboard'), 900)
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Login failed. Check your email and password.'
      setMessage(errorMsg)
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-wrapper">
      <div className="center-container">
        <div className="card slide-up">
          <div className="card-header">
            <h2 className="card-title">Sign in to InterviewAI</h2>
            <p className="card-description">
              Secure login for your AI interview dashboard.
            </p>
          </div>

          {message && <Alert type={messageType}>{message}</Alert>}

          <form onSubmit={submit}>
            <div className="form-group">
              <label className="form-label" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                className="form-input"
                placeholder="you@example.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                className="form-input"
                placeholder="Enter your password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className={`btn btn-primary btn-block ${loading ? 'btn-loading' : ''}`}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="text-center mt-md text-muted">
            New to InterviewAI? <a href="/register" style={{ color: '#7c3aed' }}>Create an account</a>
          </p>
        </div>
      </div>
    </div>
  )
}

