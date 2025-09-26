import Navbar from "./Navbar"
import Sidebar from "./Sidebar"

const Layout = ({ children }) => {
  return (
    <div className="App">
      <Navbar />
      <main role="main" className="container">
        <div className="row">
          <div className="col-md-8">{children}</div>
          <div className="col-md-4">
            <Sidebar />
          </div>
        </div>
      </main>
    </div>
  )
}

export default Layout
