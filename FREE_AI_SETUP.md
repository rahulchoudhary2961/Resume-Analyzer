# 🆓 Free AI Setup Guide

This guide shows you how to use AI features **completely FREE** with the Resume Analyzer project.

## 🎯 Free AI Options

We support **4 free AI options** (in order of recommendation):

### 1. **Groq** ⭐ (Recommended - Fastest & Free)
- **Speed**: ⚡ Very fast (faster than OpenAI)
- **Cost**: 🆓 FREE tier available
- **Quality**: Excellent
- **Setup**: 2 minutes

### 2. **Ollama** 🏠 (Local - Completely Free)
- **Speed**: Fast (runs on your computer)
- **Cost**: 🆓 100% FREE (no API needed)
- **Quality**: Good
- **Setup**: 5 minutes

### 3. **Hugging Face** 🤗 (Free Tier)
- **Speed**: Medium
- **Cost**: 🆓 FREE tier available
- **Quality**: Good
- **Setup**: 3 minutes

### 4. **OpenAI** 💰 (Paid - Best Quality)
- Only use if you have credits or want best quality

---

## 🚀 Quick Setup: Groq (Recommended)

### Step 1: Get Free API Key

1. Go to [Groq Console](https://console.groq.com/)
2. Sign up (free)
3. Navigate to **API Keys**
4. Click **"Create API Key"**
5. Copy your key

### Step 2: Configure Backend

Edit `Backend/.env`:

```env
GROQ_API_KEY=gsk_your_api_key_here
GROQ_MODEL=llama-3.1-70b-versatile
```

### Step 3: Restart Backend

```bash
cd Backend
npm start
```

**Done!** ✨ Your AI is now enabled for FREE!

---

## 🏠 Setup: Ollama (Local - 100% Free)

### Step 1: Install Ollama

**Windows:**
1. Download from [ollama.ai](https://ollama.ai/download)
2. Run the installer
3. Ollama will start automatically

**Mac:**
```bash
brew install ollama
```

**Linux:**
```bash
curl -fsSL https://ollama.ai/install.sh | sh
```

### Step 2: Download a Model

Open terminal/command prompt:

```bash
ollama pull llama2
```

This downloads a free AI model (~4GB). Takes 5-10 minutes.

**Other free models you can try:**
```bash
ollama pull mistral      # Smaller, faster
ollama pull codellama    # Better for code
ollama pull llama2:13b   # Larger, better quality
```

### Step 3: Configure Backend

Edit `Backend/.env`:

```env
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llama2
```

**Note:** No API key needed! It runs locally.

### Step 4: Restart Backend

```bash
cd Backend
npm start
```

**Done!** 🎉 AI runs completely locally and FREE!

---

## 🤗 Setup: Hugging Face (Free Tier)

### Step 1: Get Free API Key

1. Go to [Hugging Face](https://huggingface.co/)
2. Sign up (free)
3. Go to [Settings > Access Tokens](https://huggingface.co/settings/tokens)
4. Create a new token (read permission)
5. Copy your token

### Step 2: Configure Backend

Edit `Backend/.env`:

```env
HUGGINGFACE_API_KEY=hf_your_token_here
HUGGINGFACE_MODEL=mistralai/Mistral-7B-Instruct-v0.2
```

### Step 3: Restart Backend

```bash
cd Backend
npm start
```

**Done!** ✨

---

## 📊 Comparison

| Feature | Groq | Ollama | Hugging Face | OpenAI |
|---------|------|--------|--------------|--------|
| **Cost** | 🆓 Free | 🆓 Free | 🆓 Free | 💰 Paid |
| **Speed** | ⚡⚡⚡ Very Fast | ⚡⚡ Fast | ⚡ Medium | ⚡⚡ Fast |
| **Setup Time** | 2 min | 5 min | 3 min | 2 min |
| **Internet** | ✅ Required | ❌ Not needed | ✅ Required | ✅ Required |
| **Privacy** | Cloud | 🏠 Local | Cloud | Cloud |
| **Quality** | ⭐⭐⭐⭐ Excellent | ⭐⭐⭐ Good | ⭐⭐⭐ Good | ⭐⭐⭐⭐⭐ Best |

---

## 🎯 Which Should You Choose?

### Choose **Groq** if:
- ✅ You want the fastest free option
- ✅ You have internet connection
- ✅ You want easy setup

### Choose **Ollama** if:
- ✅ You want 100% privacy (runs locally)
- ✅ You don't want to depend on internet
- ✅ You want no API limits
- ✅ You're okay with downloading models (~4GB)

### Choose **Hugging Face** if:
- ✅ You want cloud-based free option
- ✅ Groq is not available in your region

---

## 🔧 Priority Order

The system automatically uses services in this order:

1. **OpenAI** (if API key provided)
2. **Groq** (if API key provided) ⭐ Recommended
3. **Hugging Face** (if API key provided)
4. **Ollama** (if installed locally)

**You only need to configure ONE!**

---

## ✅ Verify AI is Working

1. Start your backend:
   ```bash
   cd Backend
   npm start
   ```

2. Check console output - you should see:
   ```
   Using AI Service: Groq (Free)
   ```
   or
   ```
   Using AI Service: Ollama (Local/Free)
   ```

3. Upload a resume in the frontend
4. Look for ✨ **AI-Powered Analysis** badge
5. You should see enhanced analysis results!

---

## 🐛 Troubleshooting

### Groq Not Working?

- ✅ Check API key is correct
- ✅ Verify internet connection
- ✅ Check Groq console for usage limits

### Ollama Not Working?

1. **Check if Ollama is running:**
   ```bash
   ollama list
   ```
   Should show your models

2. **Check if model is downloaded:**
   ```bash
   ollama pull llama2
   ```

3. **Test Ollama directly:**
   ```bash
   ollama run llama2 "Hello"
   ```

4. **Check URL in .env:**
   ```env
   OLLAMA_URL=http://localhost:11434
   ```

### Hugging Face Not Working?

- ✅ Check API token is correct
- ✅ Some models may be loading (wait 30 seconds)
- ✅ Check Hugging Face status page

---

## 💡 Tips

1. **Start with Groq** - easiest and fastest free option
2. **Use Ollama for privacy** - everything runs locally
3. **Mix and match** - you can switch anytime by changing .env
4. **Monitor usage** - free tiers have limits (but generous)

---

## 🎉 You're All Set!

Your Resume Analyzer now has **FREE AI** capabilities:

- ✨ AI-powered resume analysis
- 🎯 Smart job matching
- 💡 Personalized suggestions
- 📊 Enhanced insights

**All for FREE!** 🆓

Enjoy your AI-enhanced Resume Analyzer! 🚀
