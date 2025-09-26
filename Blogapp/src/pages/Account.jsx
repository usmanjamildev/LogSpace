"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../contexts/AuthContext"
import axios from "axios"

const Account = () => {
  const { currentUser, updateUser } = useAuth()
  const [formData, setFormData] = useState({
    username: "",
    email: "",
  })
  const [profilePicture, setProfilePicture] = useState(null)
  const [previewUrl, setPreviewUrl] = useState("")
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [uploadingPicture, setUploadingPicture] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    if (currentUser) {
      setFormData({
        username: currentUser.username,
        email: currentUser.email,
      })
    }
  }, [currentUser])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Validate file type
      const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"]
      if (!allowedTypes.includes(file.type)) {
        setErrors((prev) => ({ ...prev, picture: "Please select a valid image file (JPG, PNG, GIF)" }))
        return
      }

      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, picture: "File size must be less than 5MB" }))
        return
      }

      setProfilePicture(file)
      setPreviewUrl(URL.createObjectURL(file))

      // Clear any previous errors
      if (errors.picture) {
        setErrors((prev) => ({ ...prev, picture: "" }))
      }
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.username.trim()) {
      newErrors.username = "Username is required"
    } else if (formData.username.length < 2 || formData.username.length > 20) {
      newErrors.username = "Username must be between 2 and 20 characters"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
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
      // Update profile information
      const response = await axios.put("/api/account", formData)

      // Upload profile picture if selected
      if (profilePicture) {
        setUploadingPicture(true)
        const formDataPicture = new FormData()
        formDataPicture.append("picture", profilePicture)

        const pictureResponse = await axios.post("/api/account/upload-picture", formDataPicture, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })

        updateUser(pictureResponse.data.user)
        setProfilePicture(null)
        setPreviewUrl("")
      } else {
        updateUser(response.data.user)
      }

      setMessage("Account updated successfully!")
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to update account")
      console.error("Error updating account:", error)
    } finally {
      setLoading(false)
      setUploadingPicture(false)
    }
  }

  if (!currentUser) {
    return (
      <div className="alert alert-warning" role="alert">
        Please log in to access your account.
      </div>
    )
  }

  const currentImageUrl = previewUrl || `/api/static/profile_pics/${currentUser.image_file}`

  return (
    <div className="container py-4">
      <div className="row align-items-center mb-4">
        <div className="col-auto">
          <img
            src={currentImageUrl || "/placeholder.svg"}
            className="rounded-circle img-fluid"
            alt="Profile Image"
            style={{ width: "100px", height: "100px", objectFit: "cover" }}
            onError={(e) => {
              e.target.src = "/placeholder.svg?key=profile"
            }}
          />
        </div>
        <div className="col">
          <h2 className="h4 mb-1">{currentUser.username}</h2>
          <p className="text-muted mb-0">{currentUser.email}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <fieldset className="mb-4">
          <legend className="border-bottom mb-4">Account Info</legend>

          {message && (
            <div
              className={`alert ${message.includes("successfully") ? "alert-success" : "alert-danger"}`}
              role="alert"
            >
              {message}
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <input
              type="text"
              className={`form-control form-control-lg ${errors.username ? "is-invalid" : ""}`}
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
            {errors.username && <div className="invalid-feedback">{errors.username}</div>}
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              className={`form-control form-control-lg ${errors.email ? "is-invalid" : ""}`}
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="mb-3">
            <label htmlFor="picture" className="form-label">
              Update Profile Picture
            </label>
            <input
              type="file"
              className={`form-control ${errors.picture ? "is-invalid" : ""}`}
              id="picture"
              name="picture"
              accept="image/*"
              onChange={handleFileChange}
            />
            {errors.picture && <div className="invalid-feedback">{errors.picture}</div>}
            <div className="form-text">Choose a JPG, PNG, or GIF file (max 5MB)</div>
          </div>
        </fieldset>

        <div>
          <button type="submit" className="btn btn-outline-info" disabled={loading || uploadingPicture}>
            {loading || uploadingPicture ? "Updating..." : "Update"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Account
