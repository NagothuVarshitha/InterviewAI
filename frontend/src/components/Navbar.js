import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaUserCircle } from 'react-icons/fa'
import { getToken, clearToken } from '../utils/auth'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  const location = useLocation()
  const token = getToken()

  const handleLogout = () => {
    clearToken()
    setShowProfileMenu(false)
    window.location.href = '/'
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          ✨ InterviewAI
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        {/* Navigation */}
        <ul className={`navbar-nav ${isMenuOpen ? 'active' : ''}`}>

          <li>
            <Link
              to="/"
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              Home
            </Link>
          </li>

          {!token ? (
            <>
              <li>
                <Link
                  to="/register"
                  className={`nav-link ${isActive('/register') ? 'active' : ''}`}
                >
                  Register
                </Link>
              </li>

              <li>
                <Link
                  to="/login"
                  className={`nav-link ${isActive('/login') ? 'active' : ''}`}
                >
                  Login
                </Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/upload"
                  className={`nav-link ${isActive('/upload') ? 'active' : ''}`}
                >
                  Upload
                </Link>
              </li>

              {/* Profile Dropdown */}
              <li
                style={{
                  position: 'relative',
                  listStyle: 'none'
                }}
              >
                <FaUserCircle
                  size={30}
                  style={{
                    cursor: 'pointer',
                    color: '#6C4CF1'
                  }}
                  onClick={() =>
                    setShowProfileMenu(!showProfileMenu)
                  }
                />

                {showProfileMenu && (
                  <div
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: '40px',
                      background: '#fff',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      minWidth: '150px',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                      zIndex: 1000
                    }}
                  >
                    <Link
                      to="/dashboard"
                      style={{
                        display: 'block',
                        padding: '10px',
                        textDecoration: 'none',
                        color: '#333'
                      }}
                      onClick={() => setShowProfileMenu(false)}
                    >
                      Dashboard
                    </Link>

                    <Link
                      to="/profile"
                      style={{
                        display: 'block',
                        padding: '10px',
                        textDecoration: 'none',
                        color: '#333'
                      }}
                      onClick={() => setShowProfileMenu(false)}
                    >
                      Profile
                    </Link>

                    <button
                      onClick={handleLogout}
                      style={{
                        width: '100%',
                        padding: '10px',
                        border: 'none',
                        background: 'white',
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  )
}