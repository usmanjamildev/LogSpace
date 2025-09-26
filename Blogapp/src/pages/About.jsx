"use client"
import React from "react"

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">About <span style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif " }} className="text-dark"  >Log<span style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif " }} className="text-success"  >Space</span></span></h1>
        <p className="lead text-muted">
          A space where ideas, stories, and knowledge find their voice.
        </p>
      </div>

      {/* Main Content */}
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 col-md-10">
            <div className="bg-white p-4 p-md-5 shadow-lg rounded">
              <h2 className="fw-semibold mb-3">Our Vision</h2>
              <p className="text-secondary fs-5">
                LogSpace is built with a single mission: to make publishing
                clean, modern, and inspiring. Just like the best spaces for
                creativity, we keep things minimal so that your words remain the
                focus.
              </p>

              <h2 className="fw-semibold mt-5 mb-3">Why LogSpace?</h2>
              <p className="text-secondary fs-5">
                Writing should be effortless. LogSpace strips away the clutter
                and distractions found elsewhere, giving creators the freedom to
                focus purely on their ideas, and readers the joy of a
                beautiful, seamless experience.
              </p>

              <blockquote className="blockquote border-start border-3 ps-3 my-4">
                <p className="mb-0 fst-italic fs-5">
                  “Your thoughts deserve a space. Welcome to LogSpace.”
                </p>
              </blockquote>

              <p className="text-secondary fs-5">
                Whether you're an experienced author or just starting out,
                LogSpace is your home for meaningful storytelling. Every post is
                an opportunity to spark curiosity, ignite conversations, and
                leave a lasting impact.
              </p>
            </div>
          </div>
        </div>

        {/* Image + Text Section */}
        <div className="row align-items-center mb-5">
          <div className="col-md-6 mb-4 mb-md-0">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="Writing inspiration"
              className="img-fluid rounded shadow-sm"
            />
          </div>
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">Our Community</h2>
            <p className="text-secondary fs-5">
              LogSpace isn’t just a blog app — it’s a gathering of minds.
              Readers and writers come together here to exchange ideas, inspire
              one another, and amplify voices that matter. In LogSpace, your
              words don’t just live, they thrive.
            </p>
          </div>
        </div>
      </div>

      {/* Footer-style Call to Action */}
      <section className="bg-light py-5 text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">Start Your Journey with <span style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif " }} className="text-dark"  >Log<span style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif " }} className="text-success"  >Space</span></span></h2>
          <p className="text-muted mb-4 fs-5">
            Join a growing community of creators and readers who believe in the
            power of words.
          </p>
          <a href="/register" className="btn btn-dark btn-lg rounded-pill px-4">
            Get Started
          </a>
        </div>
      </section>
    </div>
  )
}

export default About
