const pdfParse = require("pdf-parse");
const aiService = require("../services/aiService");

// @desc    Upload and parse a resume PDF with AI analysis
// @route   POST /api/resume/upload
// @access  Public (can be protected with auth middleware later)
async function uploadResume(req, res)
{
    try
    {
        if (!req.file)
        {
            return res.status(400).json({ error: "No resume file uploaded" });
        }

        const pdfData = await pdfParse(req.file.buffer);
        const resumeText = pdfData.text;

        // Use AI to analyze resume if enabled
        let aiAnalysis = null;
        try {
            aiAnalysis = await aiService.analyzeResume(resumeText);
        } catch (aiError) {
            console.log("AI analysis failed, using basic extraction:", aiError.message);
        }

        res.json(
        {
            message: "Resume uploaded successfully",
            text: resumeText,
            analysis: aiAnalysis || {
                skills: [],
                experience: [],
                education: [],
                summary: "",
                yearsOfExperience: 0,
                recommendations: []
            },
            aiEnabled: aiService.enabled,
            aiService: aiService.serviceName || 'None'
        });
    }
    catch (err)
    {
        res.status(500).json({ error: err.message });
    }
}

// @desc    Get AI-powered resume suggestions
// @route   POST /api/resume/suggestions
// @access  Public
async function getResumeSuggestions(req, res)
{
    try
    {
        const { resumeText, jobId } = req.body;

        if (!resumeText)
        {
            return res.status(400).json({ error: "Resume text is required" });
        }

        let targetJob = null;
        if (jobId) {
            const Job = require("../models/Job");
            targetJob = await Job.findById(jobId);
        }

        const suggestions = await aiService.generateResumeSuggestions(resumeText, targetJob);

        res.json({
            suggestions: suggestions.suggestions || [],
            overallScore: suggestions.overallScore || 0,
            summary: suggestions.summary || "",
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
    uploadResume,
    getResumeSuggestions,
};

