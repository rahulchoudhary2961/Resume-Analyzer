const Job = require("../models/Job");
const aiService = require("../services/aiService");

// @desc    Create a new job
// @route   POST /api/jobs/create
// @access  Public (can be protected with auth middleware later)
async function createJob(req, res)
{
    try
    {
        const jobData = req.body;
        
        // Use AI to extract skills from job description if not provided
        if (!jobData.skills || jobData.skills.length === 0) {
            if (jobData.description && aiService.enabled) {
                try {
                    const extractedSkills = await aiService.extractJobSkills(jobData.description);
                    jobData.skills = extractedSkills.length > 0 ? extractedSkills : jobData.skills || [];
                } catch (aiError) {
                    console.log("AI skill extraction failed:", aiError.message);
                }
            }
        }

        const job = new Job(jobData);
        await job.save();
        res.json({ message: "Job created successfully!", job });
    }
    catch (err)
    {
        res.status(500).json({ error: err.message });
    }
}

// @desc    Get all jobs
// @route   GET /api/jobs/all
// @access  Public
async function getAllJobs(req, res)
{
    try
    {
        const jobs = await Job.find();
        res.json(jobs);
    }
    catch (err)
    {
        res.status(500).json({ error: err.message });
    }
}

// @desc    Get AI-powered job match analysis
// @route   POST /api/jobs/match
// @access  Public
async function getJobMatch(req, res)
{
    try
    {
        const { resumeText, jobId } = req.body;

        if (!resumeText || !jobId)
        {
            return res.status(400).json({ error: "Resume text and job ID are required" });
        }

        const job = await Job.findById(jobId);
        if (!job)
        {
            return res.status(404).json({ error: "Job not found" });
        }

        const matchAnalysis = await aiService.matchResumeWithJob(
            resumeText,
            job.description,
            job.skills || []
        );

        res.json({
            jobId: job._id,
            jobTitle: job.title,
            matchAnalysis,
            aiEnabled: aiService.enabled,
            aiService: aiService.serviceName || 'None'
        });
    }
    catch (err)
    {
        res.status(500).json({ error: err.message });
    }
}

module.exports = {
    createJob,
    getAllJobs,
    getJobMatch,
};

