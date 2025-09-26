"use client"

import { useState } from "react"
import { Link } from "react-router-dom"

const ResetRequest = () => {
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleChange = (e) => {
    setEmail(e.target.value)
    if (errors.email) {
      setErrors({})
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!email) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid"
    }
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    setMessage("")

    try {
      const response = await fetch("/api/reset_password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage("An email has been sent with instructions to reset your password.")
      } else {
        setMessage(data.error || "An error occurred")
      }
    } catch (error) {
      setMessage("An unexpected error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center bg-light">
      <div className="card shadow-lg border-0 rounded-4 p-4" style={{ maxWidth: "500px", width: "100%" }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold">Reset Password</h2>
          <p className="text-muted">Enter your email to receive a reset link</p>
        </div>

        <form onSubmit={handleSubmit}>
          {message && (
            <div
              className={`alert ${message.includes("sent") ? "alert-info" : "alert-danger"}`}
              role="alert"
            >
              {message}
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email Address
            </label>
            <input
              type="email"
              className={`form-control form-control-lg rounded-3 ${errors.email ? "is-invalid" : ""}`}
              id="email"
              name="email"
              value={email}
              onChange={handleChange}
              required
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-success btn-lg rounded-3" disabled={loading}>
              {loading ? "Sending..." : "Request Reset Link"}
            </button>
          </div>
        </form>

        <div className="text-center border-top pt-3 mt-3">
          <small className="text-muted">
            Remember your password?
            <Link className="ms-2 text-decoration-none fw-semibold text-success" to="/login">
              Sign In
            </Link>
          </small>
        </div>
      </div>
    </div>
  )
}

export default ResetRequest
