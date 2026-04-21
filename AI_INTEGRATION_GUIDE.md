# AI Integration Guide

This guide explains how AI has been integrated into the Resume Analyzer project and how to use it.

## 🤖 AI Features

The project now includes comprehensive AI-powered features:

### 1. **AI-Powered Resume Analysis**
- Extracts structured information from resumes
- Identifies skills, experience, education
- Generates professional summary
- Calculates years of experience
- Provides improvement recommendations

### 2. **AI Job Matching**
- Semantic matching between resumes and jobs
- Detailed match analysis with strengths/weaknesses
- Identifies missing skills
- Provides personalized recommendations
- Explains match scores

### 3. **AI Resume Suggestions**
- Category-specific improvements (Skills, Experience, Education, etc.)
- Priority-based recommendations (High, Medium, Low)
- Actionable suggestions with explanations
- Overall resume score

### 4. **AI Skill Extraction**
- Automatically extracts skills from job descriptions
- Enhances job postings with relevant skills

## 🚀 Setup Instructions

### Step 1: Get OpenAI API Key

1. Sign up at [OpenAI Platform](https://platform.openai.com/)
2. Navigate to **API Keys** section
3. Click **"Create new secret key"**
4. Copy the key (starts with `sk-`)

### Step 2: Configure Backend

1. Navigate to `Backend` directory
2. Create or edit `.env` file:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/resume-analyzer
JWT_SECRET=your-jwt-secret

# AI Configuration
OPENAI_API_KEY=sk-your-api-key-here
OPENAI_MODEL=gpt-3.5-turbo
```

### Step 3: Restart Backend

```bash
cd Backend
npm start
```

### Step 4: Verify AI is Enabled

When you upload a resume, you should see:
- ✨ **AI-Powered Analysis** badge
- Enhanced analysis results
- Professional summary
- AI recommendations

## 📋 API Endpoints

### Resume Analysis (Enhanced)
```
POST /api/resume/upload
```
Now returns AI analysis if enabled:
```json
{
  "message": "Resume uploaded successfully",
  "text": "...",
  "analysis": {
    "skills": ["JavaScript", "React", ...],
    "experience": [...],
    "education": [...],
    "summary": "Professional summary...",
    "yearsOfExperience": 5,
    "recommendations": [...]
  },
  "aiEnabled": true
}
```

### Get AI Resume Suggestions
```
POST /api/resume/suggestions
Body: {
  "resumeText": "...",
  "jobId": "optional-job-id"
}
```

### Get AI Job Match Analysis
```
POST /api/jobs/match
Body: {
  "resumeText": "...",
  "jobId": "job-id"
}
```

## 🎯 Usage Examples

### Frontend Usage

1. **Upload Resume with AI Analysis:**
   - Go to `/resume` page
   - Upload PDF resume
   - See AI-powered analysis automatically

2. **Get Improvement Suggestions:**
   - After uploading resume
   - Click "Get AI-Powered Improvement Suggestions"
   - View categorized recommendations

3. **Get Job Match Analysis:**
   - Go to `/jobs` page
   - Upload resume first (if not already uploaded)
   - Click "Get AI Match Analysis" on any job
   - View detailed match breakdown

## 💰 Cost Considerations

### OpenAI Pricing (as of 2024)

- **GPT-3.5-turbo**: ~$0.002 per 1K tokens
- **GPT-4**: ~$0.03 per 1K tokens

### Typical Usage

- **Resume Analysis**: ~500-1000 tokens (~$0.001-0.002)
- **Job Matching**: ~800-1200 tokens (~$0.0016-0.0024)
- **Resume Suggestions**: ~600-1000 tokens (~$0.0012-0.002)

### Cost Optimization Tips

1. Use `gpt-3.5-turbo` for most use cases (recommended)
2. Cache analysis results when possible
3. Limit resume text length (currently limited to 3000 chars)
4. Use GPT-4 only for critical analyses

## 🔧 Configuration Options

### Model Selection

In `.env`:
```env
# Fast and cost-effective (recommended)
OPENAI_MODEL=gpt-3.5-turbo

# More accurate but expensive
OPENAI_MODEL=gpt-4

# Best balance
OPENAI_MODEL=gpt-4-turbo
```

### Fallback Behavior

If AI is not enabled or fails:
- Falls back to pattern matching
- Basic skill extraction
- Simple matching algorithm
- Graceful degradation

## 🔄 Alternative AI Services

The code can be adapted to use other AI services:

### Anthropic Claude
Modify `Backend/services/aiService.js`:
```javascript
const response = await axios.post(
  'https://api.anthropic.com/v1/messages',
  {
    model: 'claude-3-sonnet-20240229',
    messages: [...]
  },
  {
    headers: {
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    }
  }
);
```

### Google Gemini
```javascript
const response = await axios.post(
  'https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent',
  { contents: [...] },
  {
    headers: {
      'x-goog-api-key': process.env.GOOGLE_API_KEY
    }
  }
);
```

### Local Models (Ollama)
```javascript
const response = await axios.post(
  'http://localhost:11434/api/generate',
  {
    model: 'llama2',
    prompt: '...',
    stream: false
  }
);
```

## 🛡️ Security Best Practices

1. **Never commit API keys** to version control
2. Use environment variables for all secrets
3. Add `.env` to `.gitignore`
4. Rotate API keys regularly
5. Monitor API usage and costs
6. Implement rate limiting for production

## 📊 Monitoring & Debugging

### Check AI Status

Look for these indicators:
- `aiEnabled: true` in API responses
- ✨ badges in UI
- Enhanced analysis results

### Debug Issues

1. Check backend logs for AI errors
2. Verify API key is correct
3. Check OpenAI account for usage/quota
4. Ensure internet connection (for API calls)

## 🎨 UI Indicators

### AI-Enabled Features

- ✨ **Sparkle icon** - AI-powered feature
- **"AI-Enhanced"** badge
- **"AI-Powered Analysis"** labels
- Enhanced analysis sections

### Fallback Mode

- Basic analysis without AI badges
- Pattern matching results
- Simple skill extraction

## 📚 Additional Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [OpenAI Pricing](https://openai.com/pricing)
- [Best Practices](https://platform.openai.com/docs/guides/production-best-practices)

## 🚨 Troubleshooting

### AI Not Working?

1. **Check API Key:**
   ```bash
   # In Backend/.env
   OPENAI_API_KEY=sk-your-key-here
   ```

2. **Verify Backend Restart:**
   ```bash
   cd Backend
   npm start
   ```

3. **Check Console Logs:**
   - Backend: Look for "AI Analysis Error"
   - Frontend: Check browser console

4. **Test API Key:**
   ```bash
   curl https://api.openai.com/v1/models \
     -H "Authorization: Bearer sk-your-key"
   ```

### Common Errors

- **401 Unauthorized**: Invalid API key
- **429 Rate Limit**: Too many requests
- **500 Server Error**: Check backend logs

## ✨ Next Steps

1. Add your OpenAI API key
2. Restart backend server
3. Upload a resume to test AI features
4. Explore AI-powered job matching
5. Get personalized resume suggestions

Enjoy your AI-enhanced Resume Analyzer! 🚀
