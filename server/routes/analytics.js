import express from 'express';
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import User from '../models/User.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// Get recruiter analytics
router.get('/recruiter/dashboard', authenticate, authorizeRoles('recruiter', 'admin'), async (req, res) => {
  try {
    const { period = '30' } = req.query; // days
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));

    // Total jobs
    const totalJobs = await Job.countDocuments({ company: req.user._id });
    const activeJobs = await Job.countDocuments({ company: req.user._id, status: 'active' });
    const closedJobs = await Job.countDocuments({ company: req.user._id, status: 'closed' });

    // Get all job IDs for this recruiter
    const jobIds = await Job.find({ company: req.user._id }).distinct('_id');

    // Total applications
    const totalApplications = await Application.countDocuments({ job: { $in: jobIds } });
    const newApplications = await Application.countDocuments({
      job: { $in: jobIds },
      createdAt: { $gte: startDate }
    });

    // Applications by status
    const applicationsByStatus = await Application.aggregate([
      { $match: { job: { $in: jobIds } } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Applications over time (last 30 days)
    const applicationsOverTime = await Application.aggregate([
      {
        $match: {
          job: { $in: jobIds },
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Top performing jobs
    const topJobs = await Application.aggregate([
      { $match: { job: { $in: jobIds } } },
      {
        $group: {
          _id: '$job',
          applicationCount: { $sum: 1 }
        }
      },
      { $sort: { applicationCount: -1 } },
      { $limit: 5 }
    ]);

    // Populate job details
    await Job.populate(topJobs, { path: '_id', select: 'title status createdAt' });

    // Average time to hire
    const hiredApplications = await Application.find({
      job: { $in: jobIds },
      status: 'accepted'
    }).select('createdAt updatedAt');

    let avgTimeToHire = 0;
    if (hiredApplications.length > 0) {
      const totalTime = hiredApplications.reduce((sum, app) => {
        const timeDiff = app.updatedAt - app.createdAt;
        return sum + timeDiff;
      }, 0);
      avgTimeToHire = Math.round(totalTime / hiredApplications.length / (1000 * 60 * 60 * 24)); // Convert to days
    }

    // Job views analytics
    const jobViews = await Job.aggregate([
      { $match: { company: req.user._id } },
      {
        $group: {
          _id: null,
          totalViews: { $sum: '$views' },
          avgViews: { $avg: '$views' }
        }
      }
    ]);

    res.json({
      success: true,
      analytics: {
        overview: {
          totalJobs,
          activeJobs,
          closedJobs,
          totalApplications,
          newApplications,
          avgTimeToHire: avgTimeToHire || 0
        },
        applicationsByStatus,
        applicationsOverTime,
        topJobs,
        jobViews: jobViews[0] || { totalViews: 0, avgViews: 0 }
      }
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch analytics'
    });
  }
});

// Get job seeker analytics
router.get('/jobseeker/dashboard', authenticate, authorizeRoles('jobseeker'), async (req, res) => {
  try {
    const { period = '30' } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));

    // Total applications
    const totalApplications = await Application.countDocuments({ applicant: req.user._id });
    const recentApplications = await Application.countDocuments({
      applicant: req.user._id,
      createdAt: { $gte: startDate }
    });

    // Applications by status
    const applicationsByStatus = await Application.aggregate([
      { $match: { applicant: req.user._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Applications over time
    const applicationsOverTime = await Application.aggregate([
      {
        $match: {
          applicant: req.user._id,
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Profile views (if implemented)
    const profileViews = 0; // Placeholder

    // Response rate
    const respondedApplications = await Application.countDocuments({
      applicant: req.user._id,
      status: { $nin: ['pending'] }
    });
    const responseRate = totalApplications > 0
      ? Math.round((respondedApplications / totalApplications) * 100)
      : 0;

    // Success rate (shortlisted or better)
    const successfulApplications = await Application.countDocuments({
      applicant: req.user._id,
      status: { $in: ['shortlisted', 'interview-scheduled', 'interviewed', 'offered', 'accepted'] }
    });
    const successRate = totalApplications > 0
      ? Math.round((successfulApplications / totalApplications) * 100)
      : 0;

    // Saved jobs count
    const savedJobsCount = await Job.countDocuments({
      saves: req.user._id
    });

    res.json({
      success: true,
      analytics: {
        overview: {
          totalApplications,
          recentApplications,
          profileViews,
          responseRate,
          successRate,
          savedJobsCount
        },
        applicationsByStatus,
        applicationsOverTime
      }
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch analytics'
    });
  }
});

// Get admin analytics
router.get('/admin/dashboard', authenticate, authorizeRoles('admin'), async (req, res) => {
  try {
    const { period = '30' } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));

    // Total users
    const totalUsers = await User.countDocuments();
    const jobSeekers = await User.countDocuments({ role: 'jobseeker' });
    const recruiters = await User.countDocuments({ role: 'recruiter' });
    const newUsers = await User.countDocuments({ createdAt: { $gte: startDate } });

    // Total jobs
    const totalJobs = await Job.countDocuments();
    const activeJobs = await Job.countDocuments({ status: 'active' });
    const newJobs = await Job.countDocuments({ createdAt: { $gte: startDate } });

    // Total applications
    const totalApplications = await Application.countDocuments();
    const newApplications = await Application.countDocuments({ createdAt: { $gte: startDate } });

    // Users over time
    const usersOverTime = await User.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            role: '$role'
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.date': 1 } }
    ]);

    // Jobs by category
    const jobsByCategory = await Job.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Applications by status
    const applicationsByStatus = await Application.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Most active recruiters
    const activeRecruiters = await Job.aggregate([
      {
        $group: {
          _id: '$company',
          jobCount: { $sum: 1 }
        }
      },
      { $sort: { jobCount: -1 } },
      { $limit: 10 }
    ]);

    await User.populate(activeRecruiters, {
      path: '_id',
      select: 'firstName lastName email company.name'
    });

    res.json({
      success: true,
      analytics: {
        overview: {
          totalUsers,
          jobSeekers,
          recruiters,
          newUsers,
          totalJobs,
          activeJobs,
          newJobs,
          totalApplications,
          newApplications
        },
        usersOverTime,
        jobsByCategory,
        applicationsByStatus,
        activeRecruiters
      }
    });
  } catch (error) {
    console.error('Admin analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch admin analytics'
    });
  }
});

export default router;
