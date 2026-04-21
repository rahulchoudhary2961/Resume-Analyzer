# Database Seeding Scripts

## Seed Jobs

This script populates the database with 30 sample job listings.

### Usage

Make sure your MongoDB is running and your `.env` file is configured correctly.

```bash
npm run seed
```

Or run directly:

```bash
node scripts/seedJobs.js
```

### What it does

- Connects to MongoDB using the connection string from `.env`
- Clears all existing jobs (optional - you can comment this out)
- Inserts 30 diverse sample jobs with:
  - Job titles
  - Company names
  - Locations
  - Descriptions
  - Required skills

### Sample Jobs Include

- Full Stack Developers (MERN, MEAN, etc.)
- Frontend Developers (React, Vue, Angular)
- Backend Developers (Node.js, Python, Java)
- Mobile Developers (React Native, iOS, Android)
- DevOps Engineers
- Data Engineers
- Machine Learning Engineers
- And more!

### Note

The script will delete all existing jobs before inserting new ones. If you want to keep existing jobs, comment out the `Job.deleteMany({})` line in the script.
