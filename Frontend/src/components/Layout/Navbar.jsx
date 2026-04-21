import { Link, useLocation } from 'react-router-dom'
import { FiHome, FiFileText, FiBriefcase, FiLogOut } from 'react-icons/fi'
import './Navbar.css'

const Navbar = ({ onLogout }) => {
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path ? 'active' : ''
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/dashboard">
            <h2>Resume Analyzer</h2>
          </Link>
        </div>

        <ul className="navbar-menu">
          <li>
            <Link to="/dashboard" className={`navbar-link ${isActive('/dashboard')}`}>
              <FiHome />
              <span>Dashboard</span>
            </Link>
          </li>
          <li>
            <Link to="/resume" className={`navbar-link ${isActive('/resume')}`}>
              <FiFileText />
              <span>Resume</span>
            </Link>
          </li>
          <li>
            <Link to="/jobs" className={`navbar-link ${isActive('/jobs')}`}>
              <FiBriefcase />
              <span>Jobs</span>
            </Link>
          </li>
          <li>
            <button onClick={onLogout} className="navbar-link navbar-logout">
              <FiLogOut />
              <span>Logout</span>
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
