import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import Application from '../models/Application.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Create video interview room
router.post('/create-room', authenticate, async (req, res) => {
  try {
    const { applicationId } = req.body;

    const application = await Application.findById(applicationId)
      .populate('job')
      .populate('applicant');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Check permission (recruiter or applicant)
    const isRecruiter = application.job.company.toString() === req.user._id.toString();
    const isApplicant = application.applicant._id.toString() === req.user._id.toString();

    if (!isRecruiter && !isApplicant) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to create a video room for this application'
      });
    }

    // Generate unique room ID
    const roomId = uuidv4();

    // Update application with video interview details
    application.videoInterview = {
      roomId,
      scheduledAt: new Date(),
      completed: false
    };

    await application.save();

    // Notify the other party
    const io = req.app.get('io');
    const notifyUserId = isRecruiter ? application.applicant._id : application.job.company;

    io.to(notifyUserId.toString()).emit('video-interview-started', {
      applicationId: application._id,
      roomId,
      jobTitle: application.job.title
    });

    res.json({
      success: true,
      roomId,
      application
    });
  } catch (error) {
    console.error('Create room error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create video room'
    });
  }
});

// Join video interview room
router.get('/room/:roomId', authenticate, async (req, res) => {
  try {
    const { roomId } = req.params;

    const application = await Application.findOne({
      'videoInterview.roomId': roomId
    })
      .populate('job')
      .populate('applicant', 'firstName lastName avatar email')
      .populate('job.company', 'firstName lastName company avatar email');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Video room not found'
      });
    }

    // Check permission
    const isRecruiter = application.job.company._id.toString() === req.user._id.toString();
    const isApplicant = application.applicant._id.toString() === req.user._id.toString();

    if (!isRecruiter && !isApplicant) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to join this video room'
      });
    }

    res.json({
      success: true,
      room: {
        roomId,
        application,
        participants: {
          recruiter: application.job.company,
          applicant: application.applicant
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to join video room'
    });
  }
});

// End video interview
router.post('/end-interview', authenticate, async (req, res) => {
  try {
    const { applicationId, duration, recordingUrl } = req.body;

    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Update video interview details
    if (application.videoInterview) {
      application.videoInterview.completed = true;
      application.videoInterview.duration = duration;
      if (recordingUrl) {
        application.videoInterview.recordingUrl = recordingUrl;
      }

      // Update application status
      if (application.status === 'interview-scheduled') {
        application.status = 'interviewed';
      }

      await application.save();
    }

    res.json({
      success: true,
      message: 'Video interview ended successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to end video interview'
    });
  }
});

// Get ICE servers configuration (for WebRTC)
router.get('/ice-servers', authenticate, (req, res) => {
  // In production, you would use TURN servers
  const iceServers = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' }
  ];

  res.json({
    success: true,
    iceServers
  });
});

export default router;
