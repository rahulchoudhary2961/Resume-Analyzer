// Utility functions for resume analysis

export const extractSkills = (resumeText) => {
  const commonSkills = [
    'JavaScript', 'Python', 'Java', 'React', 'Node.js', 'Express',
    'MongoDB', 'SQL', 'HTML', 'CSS', 'TypeScript', 'Git', 'AWS',
    'Docker', 'Kubernetes', 'Angular', 'Vue.js', 'PHP', 'C++',
    'C#', '.NET', 'Django', 'Flask', 'Spring Boot', 'REST API',
    'GraphQL', 'Redux', 'Next.js', 'PostgreSQL', 'MySQL', 'Redis',
    'Machine Learning', 'Data Science', 'TensorFlow', 'PyTorch',
    'Agile', 'Scrum', 'DevOps', 'CI/CD', 'Linux', 'Windows'
  ]

  const resumeLower = resumeText.toLowerCase()
  const foundSkills = commonSkills.filter(skill => 
    resumeLower.includes(skill.toLowerCase())
  )

  return foundSkills
}

export const extractExperience = (resumeText) => {
  const experiencePatterns = [
    /(\d+)\+?\s*(?:years?|yrs?)\s*(?:of\s*)?(?:experience|exp)/gi,
    /experience[:\s]+(.+?)(?:\n|$)/gi,
    /work\s+experience[:\s]+(.+?)(?:\n|$)/gi,
  ]

  const experiences = []
  experiencePatterns.forEach(pattern => {
    const matches = resumeText.matchAll(pattern)
    for (const match of matches) {
      if (match[1]) {
        experiences.push(match[1].trim())
      }
    }
  })

  return experiences
}

export const extractEducation = (resumeText) => {
  const educationPatterns = [
    /(?:bachelor|master|phd|degree|diploma|university|college)[:\s]+(.+?)(?:\n|$)/gi,
    /education[:\s]+(.+?)(?:\n|$)/gi,
  ]

  const educations = []
  educationPatterns.forEach(pattern => {
    const matches = resumeText.matchAll(pattern)
    for (const match of matches) {
      if (match[1]) {
        educations.push(match[1].trim())
      }
    }
  })

  return educations
}

export const calculateMatchScore = (resumeSkills, jobSkills) => {
  if (!jobSkills || jobSkills.length === 0) return 0

  const resumeSkillsLower = resumeSkills.map(s => s.toLowerCase())
  const jobSkillsLower = jobSkills.map(s => s.toLowerCase())

  const matchedSkills = jobSkillsLower.filter(skill =>
    resumeSkillsLower.some(resumeSkill => 
      resumeSkill.includes(skill) || skill.includes(resumeSkill)
    )
  )

  return Math.round((matchedSkills.length / jobSkillsLower.length) * 100)
}

export const analyzeResume = (resumeText) => {
  const skills = extractSkills(resumeText)
  const experience = extractExperience(resumeText)
  const education = extractEducation(resumeText)

  return {
    skills,
    experience,
    education,
    wordCount: resumeText.split(/\s+/).length,
  }
}
