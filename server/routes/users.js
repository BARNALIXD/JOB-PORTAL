import express from 'express';
import User from '../models/User.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';
import { uploadResume, uploadImage } from '../middleware/upload.js';
import path from 'path';
import fs from 'fs';

const router = express.Router();

// Upload resume
router.post('/resume', authenticate, authorizeRoles('jobseeker'), (req, res) => {
  uploadResume(req, res, async (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    try {
      // Delete old resume if exists
      if (req.user.resume && req.user.resume.url) {
        const oldPath = path.join(process.cwd(), req.user.resume.url);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      // Update user resume
      const user = await User.findByIdAndUpdate(
        req.user._id,
        {
          resume: {
            url: `/uploads/${req.file.filename}`,
            filename: req.file.originalname,
            uploadedAt: new Date()
          }
        },
        { new: true }
      ).select('-password');

      res.json({
        success: true,
        message: 'Resume uploaded successfully',
        resume: user.resume
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to upload resume'
      });
    }
  });
});

// Upload avatar
router.post('/avatar', authenticate, (req, res) => {
  uploadImage(req, res, async (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    try {
      // Delete old avatar if exists
      if (req.user.avatar && req.user.avatar.startsWith('/uploads/')) {
        const oldPath = path.join(process.cwd(), req.user.avatar);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      // Update user avatar
      const user = await User.findByIdAndUpdate(
        req.user._id,
        { avatar: `/uploads/${req.file.filename}` },
        { new: true }
      ).select('-password');

      res.json({
        success: true,
        message: 'Avatar uploaded successfully',
        avatar: user.avatar
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to upload avatar'
      });
    }
  });
});

// Get user profile by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password -verificationToken -resetPasswordToken');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user profile'
    });
  }
});

// Get recruiter profile with company details
router.get('/recruiter/:id', async (req, res) => {
  try {
    const recruiter = await User.findOne({
      _id: req.params.id,
      role: 'recruiter'
    }).select('-password -verificationToken -resetPasswordToken');

    if (!recruiter) {
      return res.status(404).json({
        success: false,
        message: 'Recruiter not found'
      });
    }

    // Import Job model
    const Job = (await import('../models/Job.js')).default;

    // Get active jobs count
    const activeJobsCount = await Job.countDocuments({
      company: recruiter._id,
      status: 'active'
    });

    res.json({
      success: true,
      recruiter,
      stats: {
        activeJobs: activeJobsCount
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch recruiter profile'
    });
  }
});

// Search users (Admin only)
router.get('/search/all', authenticate, authorizeRoles('admin'), async (req, res) => {
  try {
    const { query, role, page = 1, limit = 20 } = req.query;

    const filter = {};
    if (query) {
      filter.$or = [
        { firstName: new RegExp(query, 'i') },
        { lastName: new RegExp(query, 'i') },
        { email: new RegExp(query, 'i') },
        { 'company.name': new RegExp(query, 'i') }
      ];
    }
    if (role) filter.role = role;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const users = await User.find(filter)
      .select('-password')
      .sort('-createdAt')
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(filter);

    res.json({
      success: true,
      users,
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
      message: 'Failed to search users'
    });
  }
});

export default router;
