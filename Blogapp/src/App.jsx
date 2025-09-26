import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./contexts/AuthContext"
import { useAuth } from "./contexts/AuthContext"   // ✅ import hook
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"        // ✅ import Sidebar
import Home from "./pages/Home"
import About from "./pages/About"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Account from "./pages/Account"
import CreatePost from "./pages/CreatePost"
import PostDetail from "./pages/PostDetail"
import UserPosts from "./pages/UserPosts"
import ResetRequest from "./pages/ResetRequest"
import ResetToken from "./pages/ResetToken"
import ProtectedRoute from "./components/ProtectedRoute"
import NotFound from "./pages/NotFound"

function AppLayout() {
  const { currentUser } = useAuth()   // ✅ get logged in user

  return (
    <div className="App">
      <Navbar />
      <main role="main" className="container">
        <div className="row">
          <div className={currentUser ? "col-md-8" : "col-md-12"}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/reset-password" element={<ResetRequest />} />
              <Route path="/reset-password/:token" element={<ResetToken />} />
              <Route path="/post/:id" element={<PostDetail />} />
              <Route path="/user/:username" element={<UserPosts />} />
              <Route
                path="/account"
                element={
                  <ProtectedRoute>
                    <Account />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/post/new"
                element={
                  <ProtectedRoute>
                    <CreatePost />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/post/:id/update"
                element={
                  <ProtectedRoute>
                    <CreatePost />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>

          {/* ✅ Sidebar only when logged in */}
          {currentUser && (
            <div className="col-md-4">
              <Sidebar />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppLayout />
      </Router>
    </AuthProvider>
  )
}

export default App
