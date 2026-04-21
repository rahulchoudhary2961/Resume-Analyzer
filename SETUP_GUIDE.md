# Resume Analyzer - Complete Setup Guide

This guide will help you set up and run the complete Resume Analyzer application with both backend and frontend.

## Prerequisites

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use MongoDB Atlas (cloud)
- **npm** or **yarn** (comes with Node.js)

## Project Structure

```
Resume Analyzer/
├── Backend/          # Express.js backend API
├── Frontend/         # React frontend application
└── SETUP_GUIDE.md    # This file
```

## Backend Setup

### 1. Navigate to Backend Directory

```bash
cd Backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the `Backend` directory:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/resume-analyzer
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**For MongoDB Atlas (Cloud):**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/resume-analyzer?retryWrites=true&w=majority
```

### 4. Start MongoDB

**Local MongoDB:**
- Make sure MongoDB is running on your system
- Default connection: `mongodb://localhost:27017`

**MongoDB Atlas:**
- Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Get your connection string and update `.env`

### 5. Start Backend Server

```bash
npm start
```

The backend will run on `http://localhost:3000`

You should see:
```
MongoDB Connected
Server running on port 3000
```

## Frontend Setup

### 1. Navigate to Frontend Directory

Open a new terminal window and navigate to Frontend:

```bash
cd Frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables (Optional)

Create a `.env` file in the `Frontend` directory:

```env
VITE_API_URL=http://localhost:3000/api
```

**Note:** If you don't create this file, it will default to `http://localhost:3000/api`

### 4. Start Frontend Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Running the Application

1. **Start Backend** (Terminal 1):
   ```bash
   cd Backend
   npm start
   ```

2. **Start Frontend** (Terminal 2):
   ```bash
   cd Frontend
   npm run dev
   ```

3. **Open Browser**:
   - Navigate to `http://localhost:5173`
   - You'll see the login page

## First Time Setup

1. **Register a New Account**:
   - Click "Sign up here" on the login page
   - Fill in your name, email, and password
   - Click "Create Account"

2. **Upload Your Resume**:
   - After logging in, go to "Resume" in the navigation
   - Upload a PDF resume
   - View the analysis results

3. **Browse Jobs**:
   - Go to "Jobs" in the navigation
   - See available job positions
   - View match scores based on your resume skills

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Resume
- `POST /api/resume/upload` - Upload and parse resume PDF

### Jobs
- `GET /api/jobs/all` - Get all jobs
- `POST /api/jobs/create` - Create a new job (for testing)

## Features

✅ **User Authentication**
- Secure registration and login
- JWT token-based authentication
- Protected routes

✅ **Resume Analysis**
- PDF file upload
- Automatic text extraction
- Skill detection
- Experience and education parsing

✅ **Job Matching**
- Skill-based matching algorithm
- Match score calculation (0-100%)
- Visual match indicators
- Job search functionality

✅ **Dashboard**
- Statistics overview
- Quick actions
- Tips and suggestions

## Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
- Make sure MongoDB is running
- Check your `MONGO_URI` in `.env`
- Verify MongoDB credentials if using Atlas

**Port Already in Use:**
- Change `PORT` in `.env` to a different port
- Or stop the process using port 3000

### Frontend Issues

**Cannot Connect to Backend:**
- Make sure backend is running on port 3000
- Check `VITE_API_URL` in `.env`
- Verify CORS is enabled in backend (it is by default)

**Build Errors:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Clear browser cache

### Common Issues

**CORS Errors:**
- Backend has CORS enabled by default
- If issues persist, check `Backend/server.js`

**File Upload Errors:**
- Ensure file is PDF format
- Check file size (max 5MB)
- Verify multer configuration in backend

## Production Build

### Backend
```bash
cd Backend
# Use PM2 or similar process manager
npm install -g pm2
pm2 start server.js --name resume-analyzer-backend
```

### Frontend
```bash
cd Frontend
npm run build
# Serve the dist folder with a web server like nginx
```

## Development Tips

1. **Backend Auto-reload**: Uses nodemon, automatically restarts on file changes
2. **Frontend Hot Reload**: Vite provides instant HMR (Hot Module Replacement)
3. **API Testing**: Use Postman or similar tools to test API endpoints
4. **Browser DevTools**: Use React DevTools extension for debugging

## Next Steps

- Add more resume parsing features
- Implement job application functionality
- Add email notifications
- Enhance matching algorithm
- Add user profiles
- Implement job favorites/bookmarks

## Support

For issues or questions:
1. Check the console for error messages
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed
4. Check MongoDB connection

## License

ISC
