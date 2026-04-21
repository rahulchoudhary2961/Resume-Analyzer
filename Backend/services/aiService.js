const axios = require('axios');

// AI Service for Resume Analyzer
// Supports OpenAI API, Groq (free), Hugging Face (free), and Ollama (local/free)

class AIService {
  constructor() {
    // OpenAI (Paid)
    this.openaiApiKey = process.env.OPENAI_API_KEY;
    this.openaiModel = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';
    
    // Groq (FREE - Very fast, free tier available)
    this.groqApiKey = process.env.GROQ_API_KEY;
    this.groqModel = process.env.GROQ_MODEL || 'llama-3.1-70b-versatile';
    
    // Hugging Face (FREE - Free tier available)
    this.huggingFaceApiKey = process.env.HUGGINGFACE_API_KEY;
    this.huggingFaceModel = process.env.HUGGINGFACE_MODEL || 'mistralai/Mistral-7B-Instruct-v0.2';
    
    // Ollama (FREE - Local, completely free)
    this.ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
    this.ollamaModel = process.env.OLLAMA_MODEL || 'llama2';
    this.ollamaEnabled = process.env.OLLAMA_ENABLED === 'true';
    
    // Determine which service to use (priority: OpenAI > Groq > HuggingFace > Ollama)
    this.service = this.determineService();
    this.enabled = this.service !== null;
  }

  determineService() {
    if (this.openaiApiKey) return { type: 'openai', name: 'OpenAI' };
    if (this.groqApiKey) return { type: 'groq', name: 'Groq (Free)' };
    if (this.huggingFaceApiKey) return { type: 'huggingface', name: 'Hugging Face (Free)' };
    if (this.ollamaEnabled) return { type: 'ollama', name: 'Ollama (Local/Free)' };
    return null;
  }

  /**
   * Call AI service with prompt
   */
  async callAI(prompt, systemPrompt = '') {
    switch (this.service.type) {
      case 'openai':
        return this.callOpenAI(prompt, systemPrompt);
      case 'groq':
        return this.callGroq(prompt, systemPrompt);
      case 'huggingface':
        return this.callHuggingFace(prompt, systemPrompt);
      case 'ollama':
        return this.callOllama(prompt, systemPrompt);
      default:
        return null;
    }
  }

  /**
   * Groq API (FREE - Very fast, free tier)
   */
  async callGroq(prompt, systemPrompt) {
    try {
      const response = await axios.post(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          model: this.groqModel,
          messages: [
            { role: 'system', content: systemPrompt || 'You are a helpful assistant.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.3,
          max_tokens: 2000
        },
        {
          headers: {
            'Authorization': `Bearer ${this.groqApiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000
        }
      );
      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('Groq API Error:', error.response?.data || error.message);
      // Fallback to Ollama if Groq fails
      if (this.service.type === 'groq') {
        return this.callOllama(prompt, systemPrompt);
      }
      return null;
    }
  }

  /**
   * Hugging Face Inference API (FREE)
   */
  async callHuggingFace(prompt, systemPrompt) {
    try {
      const fullPrompt = systemPrompt ? `${systemPrompt}\n\n${prompt}` : prompt;
      
      const response = await axios.post(
        `https://api-inference.huggingface.co/models/${this.huggingFaceModel}`,
        {
          inputs: fullPrompt,
          parameters: {
            max_new_tokens: 1000,
            temperature: 0.3,
            return_full_text: false
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${this.huggingFaceApiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000
        }
      );
      
      if (Array.isArray(response.data) && response.data[0]?.generated_text) {
        return response.data[0].generated_text;
      }
      if (response.data.generated_text) {
        return response.data.generated_text;
      }
      return JSON.stringify(response.data);
    } catch (error) {
      console.error('Hugging Face API Error:', error.response?.data || error.message);
      // Fallback to Ollama
      if (this.service.type === 'huggingface') {
        return this.callOllama(prompt, systemPrompt);
      }
      return null;
    }
  }

  /**
   * Ollama (FREE - Local, completely free)
   */
  async callOllama(prompt, systemPrompt) {
    try {
      const response = await axios.post(
        `${this.ollamaUrl}/api/generate`,
        {
          model: this.ollamaModel,
          prompt: systemPrompt ? `${systemPrompt}\n\n${prompt}` : prompt,
          stream: false,
          options: {
            temperature: 0.3,
            num_predict: 2000
          }
        },
        {
          timeout: 60000 // 60 seconds for local model
        }
      );
      return response.data.response;
    } catch (error) {
      console.error('Ollama Error:', error.message);
      console.log('💡 Tip: Install Ollama from https://ollama.ai and run: ollama pull llama2');
      return null;
    }
  }

  /**
   * Analyze resume text with AI to extract structured information
   */
  async analyzeResume(resumeText) {
    if (!this.enabled) {
      return this.getFallbackAnalysis(resumeText);
    }

    try {
      const prompt = `Analyze the following resume text and extract structured information. Return a JSON object with the following structure:
{
  "skills": ["skill1", "skill2", ...],
  "experience": [
    {
      "title": "Job Title",
      "company": "Company Name",
      "duration": "Duration",
      "description": "Brief description"
    }
  ],
  "education": [
    {
      "degree": "Degree Name",
      "institution": "Institution Name",
      "year": "Year"
    }
  ],
  "summary": "Professional summary in 2-3 sentences",
  "yearsOfExperience": number,
  "recommendations": ["suggestion1", "suggestion2", ...]
}

Resume Text:
${resumeText.substring(0, 3000)}`;

      const systemPrompt = 'You are an expert resume analyzer. Extract information accurately and return only valid JSON.';
      const response = await this.callAI(prompt, systemPrompt);
      
      if (!response) {
        return this.getFallbackAnalysis(resumeText);
      }

      // Extract JSON from response
      const json = this.extractJSON(response);
      if (json) {
        return json;
      }
      
      try {
        return JSON.parse(response);
      } catch {
        return this.getFallbackAnalysis(resumeText);
      }
    } catch (error) {
      console.error('AI Analysis Error:', error.message);
      return this.getFallbackAnalysis(resumeText);
    }
  }

  /**
   * Extract JSON from AI response
   */
  extractJSON(content) {
    if (!content) return null;
    
    const jsonMatch = content.match(/```json\n([\s\S]*?)\n```/) || 
                     content.match(/```\n([\s\S]*?)\n```/) ||
                     content.match(/\{[\s\S]*\}/);
    
    if (jsonMatch) {
      try {
        const jsonStr = jsonMatch[1] || jsonMatch[0];
        return JSON.parse(jsonStr);
      } catch {
        try {
          return JSON.parse(jsonMatch[0]);
        } catch {
          return null;
        }
      }
    }
    
    return null;
  }

  parseJSONArray(content) {
    if (!content) return [];

    const arrayMatch = content.match(/```json\n([\s\S]*?)\n```/) ||
      content.match(/```\n([\s\S]*?)\n```/) ||
      content.match(/\[[\s\S]*\]/);

    if (!arrayMatch) {
      return [];
    }

    try {
      const jsonStr = arrayMatch[1] || arrayMatch[0];
      const parsed = JSON.parse(jsonStr);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  /**
   * OpenAI API (Original implementation)
   */
  async callOpenAI(prompt, systemPrompt) {
    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: this.openaiModel,
          messages: [
            { role: 'system', content: systemPrompt || 'You are a helpful assistant.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.3,
          max_tokens: 2000
        },
        {
          headers: {
            'Authorization': `Bearer ${this.openaiApiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API Error:', error.response?.data || error.message);
      return null;
    }
  }

  /**
   * Match resume with job using AI semantic matching
   */
  async matchResumeWithJob(resumeText, jobDescription, jobSkills = []) {
    if (!this.enabled) {
      return this.getFallbackMatch(resumeText, jobSkills);
    }

    try {
      const prompt = `Analyze how well this resume matches the job requirements and provide a detailed assessment.

Resume Summary:
${resumeText.substring(0, 1500)}

Job Description:
${jobDescription}

Required Skills: ${jobSkills.join(', ')}

Return a JSON object with:
{
  "matchScore": number (0-100),
  "strengths": ["strength1", "strength2", ...],
  "weaknesses": ["weakness1", "weakness2", ...],
  "missingSkills": ["skill1", "skill2", ...],
  "recommendations": ["recommendation1", "recommendation2", ...],
  "matchExplanation": "Brief explanation of the match"
}`;

      const systemPrompt = 'You are an expert recruiter analyzing job-resume matches. Provide accurate assessments.';
      const response = await this.callAI(prompt, systemPrompt);
      
      if (!response) {
        return this.getFallbackMatch(resumeText, jobSkills);
      }

      const json = this.extractJSON(response);
      if (json) {
        return json;
      }

      try {
        return JSON.parse(response);
      } catch {
        return this.getFallbackMatch(resumeText, jobSkills);
      }
    } catch (error) {
      console.error('AI Matching Error:', error.message);
      return this.getFallbackMatch(resumeText, jobSkills);
    }
  }

  /**
   * Generate resume improvement suggestions
   */
  async generateResumeSuggestions(resumeText, targetJob = null) {
    if (!this.enabled) {
      return this.getFallbackSuggestions();
    }

    try {
      let prompt = `Analyze this resume and provide improvement suggestions:\n\n${resumeText.substring(0, 2000)}`;
      
      if (targetJob) {
        prompt += `\n\nTarget Job: ${targetJob.title}\nJob Description: ${targetJob.description}\nRequired Skills: ${targetJob.skills?.join(', ')}`;
      }

      prompt += `\n\nReturn a JSON object with:
{
  "suggestions": [
    {
      "category": "Skills" | "Experience" | "Education" | "Formatting" | "Content",
      "priority": "High" | "Medium" | "Low",
      "suggestion": "Detailed suggestion",
      "reason": "Why this improvement matters"
    }
  ],
  "overallScore": number (0-100),
  "summary": "Overall assessment"
}`;

      const systemPrompt = 'You are a professional resume coach. Provide actionable, specific suggestions.';
      const response = await this.callAI(prompt, systemPrompt);
      
      if (!response) {
        return this.getFallbackSuggestions();
      }

      const json = this.extractJSON(response);
      if (json) {
        return json;
      }

      try {
        return JSON.parse(response);
      } catch {
        return this.getFallbackSuggestions();
      }
    } catch (error) {
      console.error('AI Suggestions Error:', error.message);
      return this.getFallbackSuggestions();
    }
  }

  /**
   * Extract skills from job description using AI
   */
  async extractJobSkills(jobDescription) {
    if (!this.enabled) {
      return [];
    }

    try {
      const prompt = `Extract technical skills and requirements from this job description. Return a JSON array of skill names:\n\n${jobDescription.substring(0, 2000)}`;
      const systemPrompt = 'Extract technical skills from job descriptions. Return only a JSON array of strings.';
      const response = await this.callAI(prompt, systemPrompt);

      return this.parseJSONArray(response);
    } catch (error) {
      console.error('AI Skill Extraction Error:', error.message);
      return [];
    }
  }

  get serviceName() {
    return this.service?.name || 'None';
  }

  // Fallback methods when AI is not available
  getFallbackAnalysis(resumeText) {
    // Use existing pattern matching logic
    const commonSkills = [
      'JavaScript', 'Python', 'Java', 'React', 'Node.js', 'Express',
      'MongoDB', 'SQL', 'HTML', 'CSS', 'TypeScript', 'Git', 'AWS'
    ];
    const resumeLower = resumeText.toLowerCase();
    const skills = commonSkills.filter(skill => resumeLower.includes(skill.toLowerCase()));
    
    return {
      skills,
      experience: [],
      education: [],
      summary: 'Resume analysis available with AI enabled',
      yearsOfExperience: 0,
      recommendations: ['Enable AI for enhanced analysis']
    };
  }

  getFallbackMatch(resumeText, jobSkills) {
    const resumeLower = resumeText.toLowerCase();
    const matchedSkills = jobSkills.filter(skill => 
      resumeLower.includes(skill.toLowerCase())
    );
    const score = jobSkills.length > 0 
      ? Math.round((matchedSkills.length / jobSkills.length) * 100)
      : 50;

    return {
      matchScore: score,
      strengths: matchedSkills,
      weaknesses: [],
      missingSkills: jobSkills.filter(s => !matchedSkills.includes(s)),
      recommendations: ['Enable AI for detailed matching analysis'],
      matchExplanation: `Basic match based on ${matchedSkills.length} of ${jobSkills.length} skills`
    };
  }

  getFallbackSuggestions() {
    return {
      suggestions: [
        {
          category: 'Content',
          priority: 'Medium',
          suggestion: 'Enable AI for personalized resume suggestions',
          reason: 'AI can provide specific, actionable recommendations'
        }
      ],
      overallScore: 75,
      summary: 'Basic analysis complete. Enable AI for enhanced suggestions.'
    };
  }
}

module.exports = new AIService();
