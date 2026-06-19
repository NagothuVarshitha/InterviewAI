import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../services/authService'
import Alert from '../components/Alert'

/**
 * Register Page - Modern Signup Form
 * 
 * Design Pattern:
 * - Centered registration card
 * - Friendly labels and placeholder text
 * - Feedback alerts for success/error
 * - Button with loading animation
 * 
 * Interview Point: Demonstrates a welcoming signup experience
 */

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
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
      await registerUser({ email, password, full_name: fullName })
      setMessage('Registration successful! Redirecting to login...')
      setMessageType('success')
      setTimeout(() => navigate('/login'), 1000)
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Registration failed. Try another email.'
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
            <h2 className="card-title">Create your InterviewAI account</h2>
            <p className="card-description">
              Start preparing with AI-driven interview questions and resume feedback.
            </p>
          </div>

          {message && <Alert type={messageType}>{message}</Alert>}

          <form onSubmit={submit}>
            <div className="form-group">
              <label className="form-label" htmlFor="fullName">
                Full name
              </label>
              <input
                id="fullName"
                className="form-input"
                placeholder="Jane Doe"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                disabled={loading}
              />
            </div>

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
                placeholder="Choose a secure password"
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
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="text-center mt-md text-muted">
            Already have an account? <a href="/login" style={{ color: '#7c3aed' }}>Sign in</a>
          </p>
        </div>
      </div>
    </div>
  )
}

