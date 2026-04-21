import { useState } from 'react'
import { resumeAPI } from '../../services/api'
import { analyzeResume } from '../../utils/resumeAnalyzer'
import { FiUpload, FiFileText, FiCheckCircle, FiXCircle, FiAlertCircle, FiZap } from 'react-icons/fi'
import './ResumeUpload.css'

const ResumeUpload = () => {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [analysis, setAnalysis] = useState(null)
  const [aiAnalysis, setAiAnalysis] = useState(null)
  const [suggestions, setSuggestions] = useState(null)
  const [loadingSuggestions, setLoadingSuggestions] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [aiEnabled, setAiEnabled] = useState(false)

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        setError('Please upload a PDF file')
        return
      }
      if (selectedFile.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB')
        return
      }
      setFile(selectedFile)
      setError('')
      setSuccess('')
      setAnalysis(null)
    }
  }

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file first')
      return
    }

    setUploading(true)
    setError('')
    setSuccess('')

    try {
      const response = await resumeAPI.upload(file)
      
      if (response.text) {
        // Use AI analysis if available, otherwise fallback to basic analysis
        if (response.analysis && response.aiEnabled) {
          const nextAnalysis = {
            skills: response.analysis.skills || [],
            experience: response.analysis.experience || [],
            education: response.analysis.education || [],
            wordCount: response.text.split(/\s+/).length,
            rawText: response.text,
            summary: response.analysis.summary,
            yearsOfExperience: response.analysis.yearsOfExperience || 0,
            recommendations: response.analysis.recommendations || [],
          }

          setAiAnalysis(response.analysis)
          setAiEnabled(true)
          setAnalysis(nextAnalysis)
          localStorage.setItem('lastResumeAnalysis', JSON.stringify(nextAnalysis))
        } else {
          // Fallback to basic analysis
          const analysisResult = analyzeResume(response.text)
          const nextAnalysis = {
            ...analysisResult,
            rawText: response.text,
          }

          setAnalysis(nextAnalysis)
          setAiEnabled(false)
          localStorage.setItem('lastResumeAnalysis', JSON.stringify(nextAnalysis))
        }
        
        // Update stats
        const currentCount = parseInt(localStorage.getItem('resumesUploaded') || '0')
        localStorage.setItem('resumesUploaded', (currentCount + 1).toString())
        localStorage.setItem('lastResumeText', response.text)
        
        setSuccess(`Resume uploaded and analyzed successfully! ${response.aiEnabled ? 'AI-powered analysis enabled.' : ''}`)
      } else {
        setError('Failed to process resume')
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload resume. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const handleRemoveFile = () => {
    setFile(null)
    setAnalysis(null)
    setAiAnalysis(null)
    setSuggestions(null)
    setError('')
    setSuccess('')
  }

  const handleGetSuggestions = async () => {
    if (!analysis?.rawText) return
    
    setLoadingSuggestions(true)
    try {
      const response = await resumeAPI.getSuggestions(analysis.rawText)
      setSuggestions(response)
    } catch (err) {
      setError('Failed to get suggestions. Please try again.')
    } finally {
      setLoadingSuggestions(false)
    }
  }

  return (
    <div className="container">
      <div className="resume-header">
        <h1>Resume Upload & Analysis</h1>
        <p>Upload your resume in PDF format to analyze and match with job opportunities</p>
      </div>

      <div className="resume-upload-section">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Upload Resume</h2>
            <p className="card-subtitle">
              Supported format: PDF (Max 5MB)
              {aiEnabled && (
                <span className="ai-badge">
                  <FiZap /> AI-Powered Analysis
                </span>
              )}
            </p>
          </div>

          {error && (
            <div className="alert alert-error">
              <FiXCircle />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              <FiCheckCircle />
              <span>{success}</span>
            </div>
          )}

          <div className="upload-area">
            {!file ? (
              <label htmlFor="file-upload" className="upload-label">
                <div className="upload-icon">
                  <FiUpload />
                </div>
                <p>Click to upload or drag and drop</p>
                <span>PDF files only</span>
                <input
                  id="file-upload"
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="file-input"
                />
              </label>
            ) : (
              <div className="file-preview">
                <div className="file-info">
                  <FiFileText className="file-icon" />
                  <div>
                    <p className="file-name">{file.name}</p>
                    <p className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
                <button
                  onClick={handleRemoveFile}
                  className="btn btn-secondary btn-sm"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <button
            onClick={handleUpload}
            className="btn btn-primary btn-full"
            disabled={!file || uploading}
          >
            {uploading ? 'Uploading...' : 'Upload & Analyze'}
          </button>
        </div>
      </div>

      {analysis && (
        <div className="resume-analysis-section">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                Resume Analysis
                {aiEnabled && <span className="ai-indicator">AI-Enhanced</span>}
              </h2>
              <p className="card-subtitle">
                {aiEnabled 
                  ? 'AI-powered extraction of information from your resume'
                  : 'Extracted information from your resume'}
              </p>
            </div>

            {aiAnalysis?.summary && (
              <div className="ai-summary">
                <h4>Professional Summary</h4>
                <p>{aiAnalysis.summary}</p>
              </div>
            )}

            {aiAnalysis?.yearsOfExperience > 0 && (
              <div className="ai-experience-years">
                <strong>Years of Experience:</strong> {aiAnalysis.yearsOfExperience} years
              </div>
            )}

            <div className="analysis-grid">
              <div className="analysis-card">
                <h3>Skills Found</h3>
                <div className="skills-list">
                  {analysis.skills.length > 0 ? (
                    analysis.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="no-data">No skills detected</p>
                  )}
                </div>
              </div>

              <div className="analysis-card">
                <h3>Experience</h3>
                <div className="experience-list">
                  {analysis.experience.length > 0 ? (
                    analysis.experience.map((exp, index) => (
                      <div key={index} className="experience-item">
                        {typeof exp === 'object' && exp.title ? (
                          <div className="experience-detailed">
                            <strong>{exp.title}</strong>
                            {exp.company && <span className="company">{exp.company}</span>}
                            {exp.duration && <span className="duration">{exp.duration}</span>}
                            {exp.description && <p>{exp.description}</p>}
                          </div>
                        ) : (
                          <div>{exp}</div>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="no-data">No experience information found</p>
                  )}
                </div>
              </div>

              <div className="analysis-card">
                <h3>Education</h3>
                <div className="education-list">
                  {analysis.education.length > 0 ? (
                    analysis.education.map((edu, index) => (
                      <div key={index} className="education-item">
                        {typeof edu === 'object' && edu.degree ? (
                          <div className="education-detailed">
                            <strong>{edu.degree}</strong>
                            {edu.institution && <span className="institution">{edu.institution}</span>}
                            {edu.year && <span className="year">{edu.year}</span>}
                          </div>
                        ) : (
                          <div>{edu}</div>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="no-data">No education information found</p>
                  )}
                </div>
              </div>

              <div className="analysis-card">
                <h3>Statistics</h3>
                <div className="stats-list">
                  <div className="stat-item">
                    <span className="stat-label">Word Count:</span>
                    <span className="stat-value">{analysis.wordCount.toLocaleString()}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Skills Detected:</span>
                    <span className="stat-value">{analysis.skills.length}</span>
                  </div>
                  {analysis.yearsOfExperience > 0 && (
                    <div className="stat-item">
                      <span className="stat-label">Years of Experience:</span>
                      <span className="stat-value">{analysis.yearsOfExperience}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {aiAnalysis?.recommendations && aiAnalysis.recommendations.length > 0 && (
              <div className="ai-recommendations">
                <h3>AI Recommendations</h3>
                <ul>
                  {aiAnalysis.recommendations.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  ))}
                </ul>
              </div>
            )}

            {analysis && (
              <div className="suggestions-section">
                <button
                  onClick={handleGetSuggestions}
                  className="btn btn-primary"
                  disabled={loadingSuggestions}
                >
                  <FiZap />
                  {loadingSuggestions ? 'Getting AI Suggestions...' : 'Get AI-Powered Improvement Suggestions'}
                </button>
              </div>
            )}

            {suggestions && (
              <div className="suggestions-card">
                <h3>AI Improvement Suggestions</h3>
                <div className="suggestions-overview">
                  <div className="overall-score">
                    <span>Overall Resume Score: </span>
                    <strong>{suggestions.overallScore}/100</strong>
                  </div>
                  {suggestions.summary && (
                    <p className="suggestions-summary">{suggestions.summary}</p>
                  )}
                </div>
                <div className="suggestions-list">
                  {suggestions.suggestions?.map((suggestion, index) => (
                    <div key={index} className={`suggestion-item priority-${suggestion.priority?.toLowerCase()}`}>
                      <div className="suggestion-header">
                        <span className="suggestion-category">{suggestion.category}</span>
                        <span className={`suggestion-priority priority-${suggestion.priority?.toLowerCase()}`}>
                          {suggestion.priority}
                        </span>
                      </div>
                      <p className="suggestion-text">{suggestion.suggestion}</p>
                      {suggestion.reason && (
                        <p className="suggestion-reason">{suggestion.reason}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {!aiEnabled && (
        <div className="ai-info-banner">
          <FiAlertCircle />
          <div>
            <strong>AI Analysis Not Enabled</strong>
            <p>Add your OpenAI API key to the backend .env file to enable AI-powered resume analysis, matching, and suggestions.</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default ResumeUpload
