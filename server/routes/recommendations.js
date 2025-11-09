import express from 'express';
import natural from 'natural';
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();
const TfIdf = natural.TfIdf;
const tokenizer = new natural.WordTokenizer();

// Calculate job match score
const calculateMatchScore = (job, user) => {
  let score = 0;
  const weights = {
    skills: 0.4,
    experience: 0.2,
    jobType: 0.15,
    location: 0.15,
    salary: 0.1
  };

  // Skills matching
  if (user.skills && user.skills.length > 0 && job.skills && job.skills.length > 0) {
    const userSkills = user.skills.map(s => s.toLowerCase());
    const jobSkills = job.skills.map(s => s.name.toLowerCase());
    const matchingSkills = userSkills.filter(skill =>
      jobSkills.some(js => js.includes(skill) || skill.includes(js))
    );
    const skillScore = (matchingSkills.length / jobSkills.length) * 100;
    score += skillScore * weights.skills;
  }

  // Experience level matching
  if (user.experience && user.experience.length > 0) {
    const yearsOfExperience = user.experience.reduce((total, exp) => {
      const start = new Date(exp.startDate);
      const end = exp.current ? new Date() : new Date(exp.endDate);
      const years = (end - start) / (1000 * 60 * 60 * 24 * 365);
      return total + years;
    }, 0);

    const experienceLevelMap = {
      'entry': [0, 2],
      'mid': [2, 5],
      'senior': [5, 10],
      'lead': [8, 15],
      'executive': [10, 50]
    };

    const [min, max] = experienceLevelMap[job.experienceLevel] || [0, 50];
    if (yearsOfExperience >= min && yearsOfExperience <= max) {
      score += 100 * weights.experience;
    } else if (yearsOfExperience < min) {
      const diff = min - yearsOfExperience;
      score += Math.max(0, 100 - (diff * 20)) * weights.experience;
    }
  }

  // Job type preference
  if (user.preferredJobTypes && user.preferredJobTypes.includes(job.jobType)) {
    score += 100 * weights.jobType;
  }

  // Location preference
  if (user.preferredLocations && user.preferredLocations.length > 0) {
    const matchesLocation = user.preferredLocations.some(loc =>
      job.location.city?.toLowerCase().includes(loc.toLowerCase()) ||
      job.location.country?.toLowerCase().includes(loc.toLowerCase()) ||
      loc.toLowerCase() === 'remote' && job.location.type === 'remote'
    );
    if (matchesLocation) {
      score += 100 * weights.location;
    }
  } else if (job.location.type === 'remote') {
    score += 50 * weights.location; // Bonus for remote jobs
  }

  // Salary expectation
  if (user.expectedSalary && job.salary && job.salary.min && job.salary.max) {
    const userMin = user.expectedSalary.min || 0;
    const userMax = user.expectedSalary.max || Infinity;
    const jobMin = job.salary.min;
    const jobMax = job.salary.max;

    if (jobMax >= userMin && jobMin <= userMax) {
      score += 100 * weights.salary;
    }
  }

  return Math.round(score);
};

// Get job recommendations
router.get('/', authenticate, authorizeRoles('jobseeker'), async (req, res) => {
  try {
    const { limit = 20 } = req.query;

    // Get active jobs
    const jobs = await Job.find({ status: 'active' })
      .populate('company', 'firstName lastName company avatar')
      .limit(100) // Get top 100 to score
      .lean();

    // Calculate match scores
    const jobsWithScores = jobs.map(job => ({
      ...job,
      matchScore: calculateMatchScore(job, req.user)
    }));

    // Sort by score and filter jobs already applied to
    const appliedJobs = await Application.find({ applicant: req.user._id }).distinct('job');

    const recommendations = jobsWithScores
      .filter(job => !appliedJobs.some(id => id.toString() === job._id.toString()))
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, parseInt(limit));

    res.json({
      success: true,
      recommendations
    });
  } catch (error) {
    console.error('Recommendations error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch recommendations',
      error: error.message
    });
  }
});

// Get similar jobs
router.get('/similar/:jobId', async (req, res) => {
  try {
    const { jobId } = req.params;
    const { limit = 5 } = req.query;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Find similar jobs based on category, skills, and job type
    const similarJobs = await Job.find({
      _id: { $ne: jobId },
      status: 'active',
      $or: [
        { category: job.category },
        { jobType: job.jobType },
        { 'skills.name': { $in: job.skills.map(s => s.name) } }
      ]
    })
      .populate('company', 'firstName lastName company avatar')
      .limit(parseInt(limit))
      .lean();

    // Calculate similarity scores using TF-IDF
    const tfidf = new TfIdf();
    tfidf.addDocument(job.title + ' ' + job.description + ' ' + job.skills.map(s => s.name).join(' '));

    const jobsWithSimilarity = similarJobs.map(similarJob => {
      tfidf.addDocument(similarJob.title + ' ' + similarJob.description + ' ' + similarJob.skills.map(s => s.name).join(' '));
      const similarity = tfidf.tfidf(job.title, 1);
      return {
        ...similarJob,
        similarityScore: similarity
      };
    });

    const sortedJobs = jobsWithSimilarity.sort((a, b) => b.similarityScore - a.similarityScore);

    res.json({
      success: true,
      jobs: sortedJobs
    });
  } catch (error) {
    console.error('Similar jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch similar jobs'
    });
  }
});

// Get recommended candidates for a job (Recruiter)
router.get('/candidates/:jobId', authenticate, authorizeRoles('recruiter', 'admin'), async (req, res) => {
  try {
    const { jobId } = req.params;
    const { limit = 20 } = req.query;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check ownership
    if (job.company.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to view candidates for this job'
      });
    }

    // Import User model
    const User = (await import('../models/User.js')).default;

    // Get job seekers who haven't applied yet
    const appliedCandidates = await Application.find({ job: jobId }).distinct('applicant');

    const candidates = await User.find({
      role: 'jobseeker',
      _id: { $nin: appliedCandidates }
    })
      .select('-password')
      .limit(100)
      .lean();

    // Calculate match scores
    const candidatesWithScores = candidates
      .map(candidate => ({
        ...candidate,
        matchScore: calculateMatchScore(job, candidate)
      }))
      .filter(c => c.matchScore > 30) // Only show candidates with >30% match
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, parseInt(limit));

    res.json({
      success: true,
      candidates: candidatesWithScores
    });
  } catch (error) {
    console.error('Recommended candidates error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch recommended candidates'
    });
  }
});

export default router;
