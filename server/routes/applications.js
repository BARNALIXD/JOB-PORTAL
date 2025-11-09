import express from 'express';
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';
import { createNotification } from '../utils/notifications.js';

const router = express.Router();

// Apply for a job
router.post('/', authenticate, authorizeRoles('jobseeker'), async (req, res) => {
  try {
    const { jobId, coverLetter, screeningAnswers, resume } = req.body;

    // Check if job exists and is active
    const job = await Job.findById(jobId);
    if (!job || job.status !== 'active') {
      return res.status(404).json({
        success: false,
        message: 'Job not found or no longer accepting applications'
      });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user._id
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this job'
      });
    }

    // Create application
    const application = new Application({
      job: jobId,
      applicant: req.user._id,
      coverLetter,
      screeningAnswers,
      resume: resume || req.user.resume
    });

    await application.save();

    // Increment application count
    await Job.findByIdAndUpdate(jobId, { $inc: { applicationCount: 1 } });

    // Notify recruiter
    await createNotification({
      user: job.company,
      type: 'new-application',
      title: 'New Application Received',
      message: `${req.user.firstName} ${req.user.lastName} applied for ${job.title}`,
      link: `/applications/${application._id}`
    });

    // Real-time notification
    const io = req.app.get('io');
    io.to(job.company.toString()).emit('new-application', {
      application: application.toObject(),
      job: job.toObject(),
      applicant: {
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        avatar: req.user.avatar
      }
    });

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      application
    });
  } catch (error) {
    console.error('Application error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit application',
      error: error.message
    });
  }
});

// Get user's applications (Job Seeker)
router.get('/my-applications', authenticate, authorizeRoles('jobseeker'), async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    const query = { applicant: req.user._id };
    if (status) query.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const applications = await Application.find(query)
      .populate('job')
      .populate('job.company', 'firstName lastName company avatar email')
      .sort('-createdAt')
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Application.countDocuments(query);

    res.json({
      success: true,
      applications,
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
      message: 'Failed to fetch applications'
    });
  }
});

// Get applications for a job (Recruiter)
router.get('/job/:jobId', authenticate, authorizeRoles('recruiter', 'admin'), async (req, res) => {
  try {
    const { jobId } = req.params;
    const { status, page = 1, limit = 20, sort = '-createdAt' } = req.query;

    // Verify job ownership
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    if (job.company.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to view these applications'
      });
    }

    const query = { job: jobId };
    if (status) query.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const applications = await Application.find(query)
      .populate('applicant', 'firstName lastName email avatar phone skills experience education')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Application.countDocuments(query);

    // Get status counts
    const statusCounts = await Application.aggregate([
      { $match: { job: job._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    res.json({
      success: true,
      applications,
      statusCounts,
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
      message: 'Failed to fetch applications'
    });
  }
});

// Get application by ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('job')
      .populate('applicant', 'firstName lastName email avatar phone skills experience education resume')
      .populate('job.company', 'firstName lastName company avatar email phone');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Check permission
    const isApplicant = application.applicant._id.toString() === req.user._id.toString();
    const isRecruiter = application.job.company._id.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isApplicant && !isRecruiter && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to view this application'
      });
    }

    res.json({
      success: true,
      application
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch application'
    });
  }
});

// Update application status (Recruiter)
router.put('/:id/status', authenticate, authorizeRoles('recruiter', 'admin'), async (req, res) => {
  try {
    const { status, comment, feedback, rating } = req.body;

    const application = await Application.findById(req.params.id).populate('job applicant');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Check permission
    if (application.job.company.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to update this application'
      });
    }

    // Update status
    application.status = status;

    // Add to timeline
    application.timeline.push({
      status,
      comment,
      updatedBy: req.user._id,
      timestamp: new Date()
    });

    // Update feedback and rating if provided
    if (feedback) application.feedback = feedback;
    if (rating) application.rating = rating;

    await application.save();

    // Notify applicant
    await createNotification({
      user: application.applicant._id,
      type: 'application-update',
      title: 'Application Status Updated',
      message: `Your application for ${application.job.title} has been updated to: ${status}`,
      link: `/applications/${application._id}`
    });

    // Real-time notification
    const io = req.app.get('io');
    io.to(application.applicant._id.toString()).emit('application-update', {
      applicationId: application._id,
      status,
      jobTitle: application.job.title
    });

    res.json({
      success: true,
      message: 'Application status updated successfully',
      application
    });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update application status'
    });
  }
});

// Schedule interview
router.post('/:id/schedule-interview', authenticate, authorizeRoles('recruiter', 'admin'), async (req, res) => {
  try {
    const { date, time, type, meetingLink, interviewers } = req.body;

    const application = await Application.findById(req.params.id).populate('job applicant');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Check permission
    if (application.job.company.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to schedule interview'
      });
    }

    // Update interview details
    application.interview = {
      scheduled: true,
      date,
      time,
      type,
      meetingLink,
      interviewers
    };

    application.status = 'interview-scheduled';

    await application.save();

    // Notify applicant
    await createNotification({
      user: application.applicant._id,
      type: 'interview-scheduled',
      title: 'Interview Scheduled',
      message: `Your interview for ${application.job.title} has been scheduled for ${date} at ${time}`,
      link: `/applications/${application._id}`
    });

    // Real-time notification
    const io = req.app.get('io');
    io.to(application.applicant._id.toString()).emit('interview-scheduled', {
      applicationId: application._id,
      interview: application.interview,
      jobTitle: application.job.title
    });

    res.json({
      success: true,
      message: 'Interview scheduled successfully',
      application
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to schedule interview'
    });
  }
});

// Add internal note (Recruiter)
router.post('/:id/notes', authenticate, authorizeRoles('recruiter', 'admin'), async (req, res) => {
  try {
    const { note } = req.body;

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    application.internalNotes.push({
      author: req.user._id,
      note,
      createdAt: new Date()
    });

    await application.save();

    res.json({
      success: true,
      message: 'Note added successfully',
      application
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to add note'
    });
  }
});

// Withdraw application (Job Seeker)
router.put('/:id/withdraw', authenticate, authorizeRoles('jobseeker'), async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Check ownership
    if (application.applicant.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to withdraw this application'
      });
    }

    application.status = 'withdrawn';
    await application.save();

    res.json({
      success: true,
      message: 'Application withdrawn successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to withdraw application'
    });
  }
});

export default router;
