"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import axios from "axios"
import { useAuth } from "../contexts/AuthContext"

const Home = () => {
  const { currentUser } = useAuth() 
  const [posts, setPosts] = useState([])
  const [pagination, setPagination] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    if (currentUser) {
      fetchPosts(currentPage)
    }
  }, [currentPage, currentUser])

  const fetchPosts = async (page = 1) => {
    try {
      setLoading(true)
      const response = await axios.get(`/api/posts?page=${page}`)
      setPosts(response.data.posts)
      setPagination({
        total: response.data.total,
        pages: response.data.pages,
        current_page: response.data.current_page,
        has_next: response.data.has_next,
        has_prev: response.data.has_prev,
      })
    } catch (error) {
      setError("Failed to fetch posts")
      console.error("Error fetching posts:", error)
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
        <button
          key={i}
          className={`btn ${i === pagination.current_page ? "btn-info" : "btn-outline-info"} mb-4 me-2`}
          onClick={() => setCurrentPage(i)}
        >
          {i}
        </button>,
      )
    }
    return <div>{pages}</div>
  }

  // ===========================
  // Landing Page for Guests
  // ===========================
  const renderGuestLanding = () => {
    return (
      <div>
        {/* Hero Section */}
        <section className="bg-light text-dark text-center py-5 mb-5 rounded shadow">
          <div className="container">
            <h1 className="display-3 fw-bold mb-3">Welcome to <span style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif " }} className="text-dark"  >Log<span style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif " }} className="text-success"  >Space</span></span> </h1>
            <p className="lead text-muted mx-auto" style={{ maxWidth: "700px" }}>
              A modern space for writers and thinkers to share their stories and connect with readers.
            </p>
            <Link to="/register" className="btn btn-success btn-lg rounded-pill px-4">
              Get Started
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <div className="container mb-5">
          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <div className="p-4 h-100 border rounded shadow-sm">
                <h3 className="fw-bold">Write Freely</h3>
                <p className="text-muted">
                  Share your ideas with a distraction-free editor designed for clarity and focus.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="p-4 h-100 border rounded shadow-sm">
                <h3 className="fw-bold">Connect Globally</h3>
                <p className="text-muted">
                  Join a growing community of readers and writers from around the world.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="p-4 h-100 border rounded shadow-sm">
                <h3 className="fw-bold">Grow Your Voice</h3>
                <p className="text-muted">
                  Build your presence, engage with readers, and let your stories make an impact.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <section className="bg-light py-5 text-center rounded shadow-sm">
          <div className="container">
            <h2 className="fw-bold mb-3">Start your journey with <span style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif " }} className="text-dark"  >Log<span style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif " }} className="text-success"  >Space</span></span></h2>
            <p className="text-muted mb-4 fs-5">
              Your words matter. Begin today and inspire the world with your thoughts.
            </p>
            <Link to="/register" className="btn btn-success btn-lg rounded-pill px-4">
              Create an Account
            </Link>
          </div>
        </section>
      </div>
    )
  }

  // ===========================
  // Main Feed for Logged-in Users
  // ===========================
  const renderPosts = () => {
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

    if (posts.length === 0) {
      return (
        <div className="text-center">
          <h3>No posts yet</h3>
          <p>Be the first to create a post!</p>
        </div>
      )
    }

    return (
      <>
        {posts.map((post) => (
          <div key={post.id} className="card mb-4 shadow-sm rounded-3">
            <div className="card-body d-flex">
              <img
                className="rounded-circle me-3"
                src={`/api/static/profile_pics/${post.author.image_file}`}
                alt={post.author.username}
                style={{ width: "60px", height: "60px", objectFit: "cover" }}
                onError={(e) => {
                  e.target.src = "/diverse-user-avatars.png"
                }}
              />
              <div className="flex-grow-1">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <Link className="fw-bold text-decoration-none" to={`/user/${post.author.username}`}>
                    {post.author.username}
                  </Link>
                  <small className="text-muted">{formatDate(post.date_posted)}</small>
                </div>
                <h5 className="card-title mb-2">
                  <Link className="text-dark text-decoration-none" to={`/post/${post.id}`}>
                    {post.title}
                  </Link>
                </h5>
                <p className="card-text">{post.content}</p>
              </div>
            </div>
          </div>
        ))}
        {renderPagination()}
      </>
    )
  }


  // rendering the post conditionally


  return <div>{currentUser ? renderPosts() : renderGuestLanding()}</div>
}

export default Home
