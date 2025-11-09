import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
    index: true
  },
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  resume: {
    url: String,
    filename: String
  },
  coverLetter: {
    type: String,
    maxlength: 5000
  },
  status: {
    type: String,
    enum: ['pending', 'reviewing', 'shortlisted', 'interview-scheduled', 'interviewed', 'offered', 'rejected', 'withdrawn', 'accepted'],
    default: 'pending',
    index: true
  },

  // Screening answers
  screeningAnswers: [{
    question: String,
    answer: String
  }],

  // Interview details
  interview: {
    scheduled: Boolean,
    date: Date,
    time: String,
    type: {
      type: String,
      enum: ['video', 'phone', 'in-person']
    },
    meetingLink: String,
    notes: String,
    interviewers: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }]
  },

  // Video interview
  videoInterview: {
    roomId: String,
    duration: Number,
    recordingUrl: String,
    completed: Boolean,
    scheduledAt: Date
  },

  // Ratings and feedback
  rating: {
    technical: Number,
    communication: Number,
    cultural: Number,
    overall: Number
  },
  feedback: {
    type: String,
    maxlength: 2000
  },
  internalNotes: [{
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    note: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],

  // Timeline
  timeline: [{
    status: String,
    comment: String,
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],

  // Metadata
  source: {
    type: String,
    enum: ['direct', 'referral', 'linkedin', 'indeed', 'other'],
    default: 'direct'
  },
  matchScore: {
    type: Number,
    min: 0,
    max: 100
  }
}, {
  timestamps: true
});

// Compound index for unique application
applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

// Update timeline when status changes
applicationSchema.pre('save', function(next) {
  if (this.isModified('status')) {
    this.timeline.push({
      status: this.status,
      timestamp: new Date()
    });
  }
  next();
});

export default mongoose.model('Application', applicationSchema);
