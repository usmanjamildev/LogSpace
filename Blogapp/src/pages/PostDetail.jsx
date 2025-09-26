"use client"

import { useState, useEffect } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import axios from "axios"

const PostDetail = () => {
  const { id } = useParams()
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchPost()
  }, [id])

  const fetchPost = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`/api/posts/${id}`)
      setPost(response.data)
    } catch (error) {
      setError("Post not found")
      console.error("Error fetching post:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    try {
      setDeleting(true)
      await axios.delete(`/api/posts/${id}`)
      navigate("/")
    } catch (error) {
      setError("Failed to delete post")
      console.error("Error deleting post:", error)
    } finally {
      setDeleting(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    )
  }

  if (!post) {
    return (
      <div className="alert alert-warning" role="alert">
        Post not found
      </div>
    )
  }

  const isAuthor = currentUser && currentUser.id === post.user_id

  return (
    <div>
      <article className="media content-section">
        <img
          className="rounded-circle article-img"
          src={`/api/static/profile_pics/${post.author.image_file}`}
          alt={post.author.username}
          style={{ width: "60px", height: "60px", objectFit: "cover" }}
          onError={(e) => {
            e.target.src = "/diverse-user-avatars.png"
          }}
        />
        <div className="media-body">
          <div className="article-metadata">
            <Link className="me-2" to={`/user/${post.author.username}`}>
              {post.author.username}
            </Link>
            <small className="text-muted">{formatDate(post.date_posted)}</small>
            {isAuthor && (
              <div>
                <Link to={`/post/${post.id}/update`} className="btn btn-secondary btn-sm mt-1 mb-1">
                  Update
                </Link>
                <button
                  type="button"
                  className="btn btn-danger btn-sm m-1"
                  data-bs-toggle="modal"
                  data-bs-target="#deleteModal"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
          <h2 className="article-title">{post.title}</h2>
          <p className="article-content" style={{ whiteSpace: "pre-wrap" }}>
            {post.content}
          </p>
        </div>
      </article>

      {/* Bootstrap Modal */}
      <div className="modal fade" id="deleteModal" tabIndex="-1" aria-labelledby="deleteModalLabel" aria-hidden="true">
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="deleteModalLabel">
                Delete Post?
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
              <button onClick={handleDelete} className="btn btn-danger" disabled={deleting} data-bs-dismiss="modal">
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostDetail
