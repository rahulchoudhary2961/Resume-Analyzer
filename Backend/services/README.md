# AI Service

This directory contains AI-powered services for the Resume Analyzer application.

## AI Service (`aiService.js`)

A comprehensive AI service that integrates with OpenAI's API to provide:

1. **Resume Analysis** - Extract structured information from resumes
2. **Job Matching** - Semantic matching between resumes and jobs
3. **Resume Suggestions** - AI-powered improvement recommendations
4. **Skill Extraction** - Extract skills from job descriptions

## Setup

### 1. Get OpenAI API Key

1. Sign up at [OpenAI](https://platform.openai.com/)
2. Navigate to API Keys section
3. Create a new API key
4. Copy the key

### 2. Configure Environment Variables

Add to your `.env` file:

```env
OPENAI_API_KEY=sk-your-api-key-here
OPENAI_MODEL=gpt-3.5-turbo
```

### 3. Model Options

- `gpt-3.5-turbo` - Fast and cost-effective (recommended)
- `gpt-4` - More accurate but slower and more expensive
- `gpt-4-turbo` - Best balance of speed and accuracy

## Features

### Resume Analysis

Uses AI to extract:
- Skills
- Work experience (with details)
- Education history
- Professional summary
- Years of experience
- Improvement recommendations

### Job Matching

Provides:
- Match score (0-100)
- Strengths and weaknesses
- Missing skills
- Personalized recommendations
- Detailed match explanation

### Resume Suggestions

Generates:
- Category-specific suggestions (Skills, Experience, Education, etc.)
- Priority levels (High, Medium, Low)
- Actionable recommendations
- Overall resume score

## Fallback Behavior

If AI is not enabled or fails:
- Falls back to pattern matching
- Basic skill extraction
- Simple matching algorithm
- Graceful degradation

## Cost Considerations

- GPT-3.5-turbo: ~$0.002 per 1K tokens
- GPT-4: ~$0.03 per 1K tokens
- Typical resume analysis: ~500-1000 tokens
- Typical job match: ~800-1200 tokens

## Alternative AI Services

To use other AI services, modify `aiService.js`:

### Anthropic Claude
```javascript
// Replace OpenAI calls with Claude API
const response = await axios.post(
  'https://api.anthropic.com/v1/messages',
  { ... }
);
```

### Google Gemini
```javascript
// Use Google's Gemini API
const response = await axios.post(
  'https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent',
  { ... }
);
```

### Local Models (Ollama)
```javascript
// Use local models for privacy
const response = await axios.post(
  'http://localhost:11434/api/generate',
  { model: 'llama2', prompt: ... }
);
```

## API Usage

The service is automatically used by:
- `resumeController.js` - Resume upload and analysis
- `jobController.js` - Job matching and skill extraction

No additional configuration needed once API key is set!
