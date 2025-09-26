"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import axios from "axios"

const UserPosts = () => {
  const { username } = useParams()
  const [data, setData] = useState({ user: null, posts: [] })
  const [pagination, setPagination] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    fetchUserPosts(currentPage)
  }, [username, currentPage])

  const fetchUserPosts = async (page = 1) => {
    try {
      setLoading(true)
      const response = await axios.get(`/api/users/${username}/posts?page=${page}`)
      setData({
        user: response.data.user,
        posts: response.data.posts,
      })
      setPagination({
        total: response.data.total,
        pages: response.data.pages,
        current_page: response.data.current_page,
        has_next: response.data.has_next,
        has_prev: response.data.has_prev,
      })
    } catch (error) {
      setError("User not found")
      console.error("Error fetching user posts:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  const renderPagination = () => {
    if (pagination.pages <= 1) return null

    const pages = []
    for (let i = 1; i <= pagination.pages; i++) {
      pages.push(
        <li key={i} className={`page-item ${i === pagination.current_page ? "active" : ""}`}>
          <button className="page-link" onClick={() => setCurrentPage(i)}>
            {i}
          </button>
        </li>,
      )
    }

    return (
      <nav aria-label="User posts pagination">
        <ul className="pagination justify-content-center">{pages}</ul>
      </nav>
    )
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

  return (
    <div>
      <h1 className="mb-4">
        Posts by {data.user?.username} ({pagination.total || 0})
      </h1>

      {data.posts.length === 0 ? (
        <div className="text-center">
          <h3>No posts yet</h3>
          <p>{data.user?.username} hasn't posted anything yet.</p>
        </div>
      ) : (
        <>
          {data.posts.map((post) => (
            <article key={post.id} className="d-flex p-3 mb-4 bg-light rounded shadow-sm align-items-start">
              <img
                className="rounded-circle me-3"
                src={`/api/static/profile_pics/${post.author.image_file}`}
                alt={post.author.username}
                width="60"
                height="60"
                style={{ objectFit: "cover" }}
                onError={(e) => {
                  e.target.src = "/diverse-user-avatars.png"
                }}
              />
              <div className="flex-grow-1">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <Link className="fw-semibold text-decoration-none me-2" to={`/user/${post.author.username}`}>
                    {post.author.username}
                  </Link>
                  <small className="text-muted">{formatDate(post.date_posted)}</small>
                </div>
                <h2 className="h5 mb-2">
                  <Link className="text-dark text-decoration-none" to={`/post/${post.id}`}>
                    {post.title}
                  </Link>
                </h2>
                <p className="mb-0">{post.content}</p>
              </div>
            </article>
          ))}
          {renderPagination()}
        </>
      )}
    </div>
  )
}

export default UserPosts
