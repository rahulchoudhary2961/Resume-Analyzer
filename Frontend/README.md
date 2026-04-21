# Resume Analyzer - Frontend

A modern React-based frontend application for analyzing resumes and matching them with job opportunities.

## Features

- 🔐 User Authentication (Login/Register)
- 📄 Resume Upload & Analysis (PDF parsing)
- 💼 Job Listing & Matching
- 📊 Dashboard with Statistics
- 🎨 Modern, Responsive UI

## Tech Stack

- **React 18** - UI library
- **React Router** - Navigation
- **Vite** - Build tool
- **Axios** - HTTP client
- **React Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the Frontend directory:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional):
```env
VITE_API_URL=http://localhost:3000/api
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Project Structure

```
Frontend/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── Dashboard/
│   │   │   └── Dashboard.jsx
│   │   ├── Jobs/
│   │   │   └── JobList.jsx
│   │   ├── Layout/
│   │   │   └── Navbar.jsx
│   │   └── Resume/
│   │       └── ResumeUpload.jsx
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   └── resumeAnalyzer.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## API Integration

The frontend integrates with the backend API endpoints:

- `/api/auth/register` - User registration
- `/api/auth/login` - User login
- `/api/resume/upload` - Resume upload
- `/api/jobs/all` - Get all jobs
- `/api/jobs/create` - Create a job (admin)

## Features in Detail

### Authentication
- Secure login and registration
- JWT token-based authentication
- Protected routes

### Resume Analysis
- PDF file upload
- Automatic skill extraction
- Experience and education parsing
- Resume statistics

### Job Matching
- Skill-based matching algorithm
- Match score calculation
- Job search functionality
- Visual match indicators

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:3000/api)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC
