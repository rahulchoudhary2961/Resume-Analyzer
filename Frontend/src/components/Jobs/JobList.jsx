import { useState, useEffect } from 'react'
import { jobAPI } from '../../services/api'
import { calculateMatchScore } from '../../utils/resumeAnalyzer'
import { FiBriefcase, FiMapPin, FiCalendar, FiTrendingUp, FiSearch, FiZap, FiX } from 'react-icons/fi'
import './JobList.css'

const JobList = () => {
  const [jobs, setJobs] = useState([])
  const [filteredJobs, setFilteredJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [resumeSkills, setResumeSkills] = useState([])
  const [resumeText, setResumeText] = useState('')
  const [aiMatchAnalysis, setAiMatchAnalysis] = useState(null)
  const [loadingMatch, setLoadingMatch] = useState(null)

  useEffect(() => {
    fetchJobs()
    loadResumeSkills()
  }, [])

  useEffect(() => {
    filterJobs()
  }, [searchTerm, jobs])

  const fetchJobs = async () => {
    try {
      const data = await jobAPI.getAll()
      setJobs(data)
      setFilteredJobs(data)
    } catch (err) {
      console.error('Error fetching jobs:', err)
    } finally {
      setLoading(false)
    }
  }

  const loadResumeSkills = () => {
    const lastAnalysis = localStorage.getItem('lastResumeAnalysis')
    const lastResumeText = localStorage.getItem('lastResumeText')
    
    if (lastAnalysis) {
      try {
        const analysis = JSON.parse(lastAnalysis)
        setResumeSkills(analysis.skills || [])
      } catch (err) {
        console.error('Error parsing resume analysis:', err)
      }
    }
    
    if (lastResumeText) {
      setResumeText(lastResumeText)
    }
  }

  const handleGetAIMatch = async (jobId) => {
    if (!resumeText) {
      alert('Please upload a resume first to get AI-powered match analysis')
      return
    }

    setLoadingMatch(jobId)
    try {
      const analysis = await jobAPI.getMatch(resumeText, jobId)
      setAiMatchAnalysis({ jobId, ...analysis })
    } catch (err) {
      console.error('Error getting AI match:', err)
      alert('Failed to get AI match analysis. Make sure AI is enabled in backend.')
    } finally {
      setLoadingMatch(null)
    }
  }

  const filterJobs = () => {
    if (!searchTerm.trim()) {
      setFilteredJobs(jobs)
      return
    }

    const filtered = jobs.filter(job =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.skills?.some(skill => 
        skill.toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
    setFilteredJobs(filtered)
  }

  const getMatchScore = (job) => {
    if (!resumeSkills.length || !job.skills || !job.skills.length) {
      return null
    }
    return calculateMatchScore(resumeSkills, job.skills)
  }

  const getMatchColor = (score) => {
    if (score >= 80) return 'var(--success-color)'
    if (score >= 60) return 'var(--warning-color)'
    return 'var(--danger-color)'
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
      <div className="jobs-header">
        <h1>Job Opportunities</h1>
        <p>Browse available positions and see how your resume matches</p>
      </div>

      <div className="jobs-search">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search jobs by title, company, location, or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {resumeSkills.length > 0 && (
        <div className="match-info">
          <p>
            <FiTrendingUp /> Your resume skills are being used to calculate match scores
          </p>
        </div>
      )}

      {filteredJobs.length === 0 ? (
        <div className="no-jobs">
          <FiBriefcase className="no-jobs-icon" />
          <h2>No jobs found</h2>
          <p>
            {searchTerm
              ? 'Try adjusting your search terms'
              : 'No job listings available at the moment'}
          </p>
        </div>
      ) : (
        <div className="jobs-grid">
          {filteredJobs.map((job) => {
            const matchScore = getMatchScore(job)
            return (
              <div key={job._id} className="job-card">
                <div className="job-card-header">
                  <div className="job-title-section">
                    <h3>{job.title}</h3>
                    <p className="job-company">{job.company}</p>
                  </div>
                  {matchScore !== null && (
                    <div
                      className="match-badge"
                      style={{ backgroundColor: getMatchColor(matchScore) }}
                    >
                      {matchScore}% Match
                    </div>
                  )}
                </div>

                <div className="job-details">
                  {job.location && (
                    <div className="job-detail">
                      <FiMapPin />
                      <span>{job.location}</span>
                    </div>
                  )}
                  {job.createdAt && (
                    <div className="job-detail">
                      <FiCalendar />
                      <span>
                        {new Date(job.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>

                {job.description && (
                  <p className="job-description">
                    {job.description.length > 150
                      ? `${job.description.substring(0, 150)}...`
                      : job.description}
                  </p>
                )}

                {job.skills && job.skills.length > 0 && (
                  <div className="job-skills">
                    {job.skills.slice(0, 5).map((skill, index) => (
                      <span
                        key={index}
                        className={`job-skill ${
                          resumeSkills.some(
                            (rs) => rs.toLowerCase() === skill.toLowerCase()
                          )
                            ? 'job-skill-matched'
                            : ''
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                    {job.skills.length > 5 && (
                      <span className="job-skill-more">
                        +{job.skills.length - 5} more
                      </span>
                    )}
                  </div>
                )}

                {matchScore !== null && matchScore < 50 && (
                  <div className="job-suggestion">
                    <p>
                      💡 Upload a resume with more matching skills to improve
                      your match score
                    </p>
                  </div>
                )}

                {resumeText && (
                  <button
                    onClick={() => handleGetAIMatch(job._id)}
                    className="btn btn-primary btn-sm btn-full"
                    disabled={loadingMatch === job._id}
                  >
                    <FiZap />
                    {loadingMatch === job._id ? 'Analyzing...' : 'Get AI Match Analysis'}
                  </button>
                )}

                {aiMatchAnalysis && aiMatchAnalysis.jobId === job._id && (
                  <div className="ai-match-analysis">
                    <div className="ai-match-header">
                      <h4>✨ AI-Powered Match Analysis</h4>
                      <button
                        onClick={() => setAiMatchAnalysis(null)}
                        className="close-btn"
                      >
                        <FiX />
                      </button>
                    </div>
                    
                    <div className="ai-match-score">
                      <span>Match Score: </span>
                      <strong style={{ color: getMatchColor(aiMatchAnalysis.matchAnalysis?.matchScore || 0) }}>
                        {aiMatchAnalysis.matchAnalysis?.matchScore || 0}%
                      </strong>
                    </div>

                    {aiMatchAnalysis.matchAnalysis?.matchExplanation && (
                      <p className="ai-match-explanation">
                        {aiMatchAnalysis.matchAnalysis.matchExplanation}
                      </p>
                    )}

                    {aiMatchAnalysis.matchAnalysis?.strengths && aiMatchAnalysis.matchAnalysis.strengths.length > 0 && (
                      <div className="ai-match-section">
                        <h5>✅ Strengths</h5>
                        <ul>
                          {aiMatchAnalysis.matchAnalysis.strengths.map((strength, idx) => (
                            <li key={idx}>{strength}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {aiMatchAnalysis.matchAnalysis?.weaknesses && aiMatchAnalysis.matchAnalysis.weaknesses.length > 0 && (
                      <div className="ai-match-section">
                        <h5>⚠️ Areas for Improvement</h5>
                        <ul>
                          {aiMatchAnalysis.matchAnalysis.weaknesses.map((weakness, idx) => (
                            <li key={idx}>{weakness}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {aiMatchAnalysis.matchAnalysis?.missingSkills && aiMatchAnalysis.matchAnalysis.missingSkills.length > 0 && (
                      <div className="ai-match-section">
                        <h5>📚 Missing Skills</h5>
                        <div className="missing-skills">
                          {aiMatchAnalysis.matchAnalysis.missingSkills.map((skill, idx) => (
                            <span key={idx} className="missing-skill-tag">{skill}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {aiMatchAnalysis.matchAnalysis?.recommendations && aiMatchAnalysis.matchAnalysis.recommendations.length > 0 && (
                      <div className="ai-match-section">
                        <h5>💡 Recommendations</h5>
                        <ul>
                          {aiMatchAnalysis.matchAnalysis.recommendations.map((rec, idx) => (
                            <li key={idx}>{rec}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default JobList
