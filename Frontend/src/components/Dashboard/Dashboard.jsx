import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FiFileText, FiBriefcase, FiTrendingUp, FiUpload } from 'react-icons/fi'
import { resumeAPI, jobAPI } from '../../services/api'
import './Dashboard.css'

const Dashboard = () => {
  const [stats, setStats] = useState({
    resumesUploaded: 0,
    jobsAvailable: 0,
    averageMatch: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const jobs = await jobAPI.getAll()
      setStats({
        resumesUploaded: parseInt(localStorage.getItem('resumesUploaded') || '0'),
        jobsAvailable: jobs.length,
        averageMatch: 75, // Mock data - can be calculated from actual matches
      })
    } catch (err) {
      console.error('Error fetching stats:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome to your Resume Analyzer dashboard</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon stat-icon-primary">
            <FiFileText />
          </div>
          <div className="stat-content">
            <h3>{stats.resumesUploaded}</h3>
            <p>Resumes Uploaded</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-success">
            <FiBriefcase />
          </div>
          <div className="stat-content">
            <h3>{stats.jobsAvailable}</h3>
            <p>Available Jobs</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-warning">
            <FiTrendingUp />
          </div>
          <div className="stat-content">
            <h3>{stats.averageMatch}%</h3>
            <p>Average Match Score</p>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <div className="action-card">
          <div className="action-icon">
            <FiUpload />
          </div>
          <h3>Upload Resume</h3>
          <p>Upload and analyze your resume to find matching job opportunities</p>
          <Link to="/resume" className="btn btn-primary">
            Upload Resume
          </Link>
        </div>

        <div className="action-card">
          <div className="action-icon">
            <FiBriefcase />
          </div>
          <h3>Browse Jobs</h3>
          <p>Explore available job positions and see how your resume matches</p>
          <Link to="/jobs" className="btn btn-primary">
            View Jobs
          </Link>
        </div>
      </div>

      <div className="dashboard-tips">
        <h2>Tips for Better Matches</h2>
        <ul>
          <li>Keep your resume updated with relevant skills and experience</li>
          <li>Use keywords from job descriptions in your resume</li>
          <li>Highlight your achievements and quantifiable results</li>
          <li>Regularly update your resume to reflect new skills</li>
        </ul>
      </div>
    </div>
  )
}

export default Dashboard
