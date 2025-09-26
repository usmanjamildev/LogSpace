"use client"
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import axios from "../utlis/api"
import { useAuth } from "../contexts/AuthContext"

const CreatePost = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const isEditing = Boolean(id)

  const [formData, setFormData] = useState({ title: "", content: "" })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    if (!currentUser) {
      navigate("/login")
    }
  }, [currentUser, navigate])

  useEffect(() => {
    if (isEditing && currentUser) fetchPost()
  }, [id, isEditing, currentUser])

  const fetchPost = async () => {
    try {
      const { data } = await axios.get(`/api/posts/${id}`)
      setFormData({ title: data.title, content: data.content })
    } catch {
      setMessage("Failed to load post")
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }))
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.title.trim()) newErrors.title = "Title is required"
    if (!formData.content.trim()) newErrors.content = "Content is required"
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) return setErrors(newErrors)

    setLoading(true)
    setMessage("")


    try {

      const token = localStorage.getItem("token")
      if (!token) {
        setMessage("Authentication required. Please log in again.")
        navigate("/login")
        return
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }

      if (isEditing) {
        await axios.put(`/api/posts/${id}`, formData, config)
        navigate(`/post/${id}`)
      } else {
        const response = await axios.post("/api/posts", JSON.stringify(formData), config)
        navigate(`/post/${response.data.post.id}`)
      }
    } catch (error) {
      setMessage(error.response?.data?.error || "Failed to save post")
    } finally {
      setLoading(false)
    }
  }

  if (!currentUser) return <div className="content-section">Loading...</div>

  return (
    <div className="content-section">
      <form onSubmit={handleSubmit}>
        <fieldset className="mb-4">
          <legend className="border-bottom mb-4">
            {isEditing ? "Update Post" : "Create New Post"}
          </legend>
          {message && <div className="alert alert-danger">{message}</div>}
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className={`form-control ${errors.title ? "is-invalid" : ""}`}
              name="title"
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <div className="invalid-feedback">{errors.title}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Content</label>
            <textarea
              className={`form-control ${errors.content ? "is-invalid" : ""}`}
              name="content"
              rows="8"
              value={formData.content}
              onChange={handleChange}
            />
            {errors.content && <div className="invalid-feedback">{errors.content}</div>}
          </div>
        </fieldset>
        <button type="submit" className="btn btn-outline-info" disabled={loading}>
          {loading ? (isEditing ? "Updating..." : "Creating...") : isEditing ? "Update" : "Post"}
        </button>
      </form>
    </div>
  )
}

export default CreatePost
