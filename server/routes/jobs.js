import express from 'express';
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import { authenticate, authorizeRoles, optionalAuth } from '../middleware/auth.js';
import { createNotification } from '../utils/notifications.js';

const router = express.Router();

// Get all jobs with advanced filtering and search
router.get('/', optionalAuth, async (req, res) => {
  try {
    const {
      search,
      category,
      jobType,
      experienceLevel,
      location,
      city,
      country,
      salaryMin,
      salaryMax,
      locationType,
      skills,
      featured,
      urgent,
      page = 1,
      limit = 20,
      sort = '-createdAt'
    } = req.query;

    // Build query
    const query = { status: 'active' };

    // Text search
    if (search) {
      query.$text = { $search: search };
    }

    // Filters
    if (category) query.category = category;
    if (jobType) query.jobType = jobType;
    if (experienceLevel) query.experienceLevel = experienceLevel;
    if (locationType) query['location.type'] = locationType;
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (country) query['location.country'] = new RegExp(country, 'i');
    if (featured === 'true') query.featured = true;
    if (urgent === 'true') query.urgent = true;

    // Salary range
    if (salaryMin || salaryMax) {
      query['salary.min'] = {};
      if (salaryMin) query['salary.min'].$gte = parseInt(salaryMin);
      if (salaryMax) query['salary.max'] = { $lte: parseInt(salaryMax) };
    }

    // Skills filter
    if (skills) {
      const skillsArray = skills.split(',');
      query['skills.name'] = { $in: skillsArray };
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const jobs = await Job.find(query)
      .populate('company', 'firstName lastName email company avatar')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await Job.countDocuments(query);

    // Add save status for authenticated users
    if (req.user) {
      jobs.forEach(job => {
        job.isSaved = job.saves?.some(id => id.toString() === req.user._id.toString());
      });
    }

    res.json({
      success: true,
      jobs,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch jobs',
      error: error.message
    });
  }
});

// Get job by ID or slug
router.get('/:identifier', optionalAuth, async (req, res) => {
  try {
    const { identifier } = req.params;

    // Try to find by ID first, then by slug
    let job = await Job.findById(identifier).populate('company', 'firstName lastName email company avatar phone').lean();

    if (!job) {
      job = await Job.findOne({ slug: identifier }).populate('company', 'firstName lastName email company avatar phone').lean();
    }

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Increment views
    await Job.findByIdAndUpdate(job._id, { $inc: { views: 1 } });

    // Check if user has applied
    if (req.user) {
      const application = await Application.findOne({
        job: job._id,
        applicant: req.user._id
      });
      job.hasApplied = !!application;
      job.isSaved = job.saves?.some(id => id.toString() === req.user._id.toString());
    }

    res.json({
      success: true,
      job
    });
  } catch (error) {
    console.error('Get job error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch job'
    });
  }
});

// Create job (Recruiter only)
router.post('/', authenticate, authorizeRoles('recruiter', 'admin'), async (req, res) => {
  try {
    const jobData = {
      ...req.body,
      company: req.user._id
    };

    const job = new Job(jobData);
    await job.save();

    // Notify job seekers with matching preferences
    const io = req.app.get('io');
    io.emit('new-job', {
      job: job.toObject(),
      category: job.category,
      jobType: job.jobType,
      location: job.location
    });

    res.status(201).json({
      success: true,
      message: 'Job posted successfully',
      job
    });
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create job',
      error: error.message
    });
  }
});

// Update job (Recruiter only - own jobs)
router.put('/:id', authenticate, authorizeRoles('recruiter', 'admin'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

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
        message: 'You do not have permission to update this job'
      });
    }

    Object.assign(job, req.body);
    await job.save();

    res.json({
      success: true,
      message: 'Job updated successfully',
      job
    });
  } catch (error) {
    console.error('Update job error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update job'
    });
  }
});

// Delete job (Recruiter only - own jobs)
router.delete('/:id', authenticate, authorizeRoles('recruiter', 'admin'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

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
        message: 'You do not have permission to delete this job'
      });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Job deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete job'
    });
  }
});

// Save/Unsave job
router.post('/:id/save', authenticate, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    const isSaved = job.saves.includes(req.user._id);

    if (isSaved) {
      job.saves = job.saves.filter(id => id.toString() !== req.user._id.toString());
    } else {
      job.saves.push(req.user._id);
    }

    await job.save();

    res.json({
      success: true,
      message: isSaved ? 'Job unsaved' : 'Job saved',
      isSaved: !isSaved
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to save job'
    });
  }
});

// Get saved jobs
router.get('/user/saved', authenticate, async (req, res) => {
  try {
    const jobs = await Job.find({
      saves: req.user._id,
      status: 'active'
    }).populate('company', 'firstName lastName company avatar');

    res.json({
      success: true,
      jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch saved jobs'
    });
  }
});

// Get recruiter's jobs
router.get('/recruiter/my-jobs', authenticate, authorizeRoles('recruiter', 'admin'), async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    const query = { company: req.user._id };
    if (status) query.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const jobs = await Job.find(query)
      .sort('-createdAt')
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Job.countDocuments(query);

    // Get application counts
    const jobsWithCounts = await Promise.all(
      jobs.map(async (job) => {
        const applicationCount = await Application.countDocuments({ job: job._id });
        return {
          ...job.toObject(),
          applicationCount
        };
      })
    );

    res.json({
      success: true,
      jobs: jobsWithCounts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch jobs'
    });
  }
});

// Get job categories
router.get('/meta/categories', async (req, res) => {
  try {
    const categories = await Job.distinct('category');
    res.json({
      success: true,
      categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch categories'
    });
  }
});

// Get job statistics
router.get('/meta/stats', async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments({ status: 'active' });
    const totalCompanies = await Job.distinct('company').then(companies => companies.length);

    const jobsByType = await Job.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: '$jobType', count: { $sum: 1 } } }
    ]);

    const jobsByCategory = await Job.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      stats: {
        totalJobs,
        totalCompanies,
        jobsByType,
        jobsByCategory
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics'
    });
  }
});

export default router;
