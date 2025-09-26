"use client"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"

const Navbar = () => {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <header className="site-header border-bottom shadow-sm">
      <nav className="navbar navbar-expand-md navbar-light bg-white py-2">
        <div className="container">
          {/* Brand / Logo */}
          <Link className="navbar-brand fw-bold fs-4 text-dark" style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif" }} to="/">
            Log<span style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif " }} className="text-success" >Space</span>
          </Link>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarToggle"
            aria-controls="navbarToggle"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse" id="navbarToggle">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <Link className="nav-link text-dark fw-semibold" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark fw-semibold" to="/about">
                  About
                </Link>
              </li>

              {currentUser ? (
                <>
                  <li className="nav-item">
                    <Link
                      className="btn btn-sm btn-success px-3 me-2"
                      to="/post/new"
                    >
                      Write
                    </Link>
                  </li>
                  <li className="nav-item dropdown">
                    <a
                      className="nav-link dropdown-toggle fw-semibold text-dark"
                      href="/#"
                      id="accountDropdown"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      Account
                    </a>
                    <ul
                      className="dropdown-menu dropdown-menu-end"
                      aria-labelledby="accountDropdown"
                    >
                      <li>
                        <Link className="dropdown-item" to="/account">
                          Profile
                        </Link>
                      </li>
                      <li>
                        <button
                          className="dropdown-item text-danger"
                          onClick={handleLogout}
                        >
                          Logout
                        </button>
                      </li>
                    </ul>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <Link className="nav-link fw-semibold text-dark" to="/login">
                      Sign in
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      className="btn btn-sm btn-outline-dark px-3"
                      to="/register"
                    >
                      Get Started
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
