import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    index: 'text'
  },
  description: {
    type: String,
    required: true
  },
  shortDescription: {
    type: String,
    maxlength: 200
  },
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  location: {
    type: {
      type: String,
      enum: ['remote', 'onsite', 'hybrid'],
      default: 'onsite'
    },
    city: String,
    state: String,
    country: String,
    address: String
  },
  jobType: {
    type: String,
    enum: ['full-time', 'part-time', 'contract', 'internship', 'temporary'],
    required: true
  },
  experienceLevel: {
    type: String,
    enum: ['entry', 'mid', 'senior', 'lead', 'executive'],
    required: true
  },
  salary: {
    min: Number,
    max: Number,
    currency: {
      type: String,
      default: 'USD'
    },
    period: {
      type: String,
      enum: ['hourly', 'monthly', 'yearly'],
      default: 'yearly'
    },
    negotiable: {
      type: Boolean,
      default: false
    }
  },
  skills: [{
    name: String,
    required: Boolean,
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert']
    }
  }],
  requirements: [String],
  responsibilities: [String],
  benefits: [String],
  category: {
    type: String,
    required: true,
    index: true
  },
  tags: [String],

  // Application settings
  applicationDeadline: Date,
  openings: {
    type: Number,
    default: 1
  },
  applicationCount: {
    type: Number,
    default: 0
  },

  // Status
  status: {
    type: String,
    enum: ['draft', 'active', 'closed', 'filled'],
    default: 'active'
  },
  featured: {
    type: Boolean,
    default: false
  },
  urgent: {
    type: Boolean,
    default: false
  },

  // SEO
  slug: {
    type: String,
    unique: true,
    index: true
  },
  metaDescription: String,
  metaKeywords: [String],

  // Engagement tracking
  views: {
    type: Number,
    default: 0
  },
  saves: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],

  // Interview settings
  videoInterviewEnabled: {
    type: Boolean,
    default: false
  },
  screeningQuestions: [{
    question: String,
    type: {
      type: String,
      enum: ['text', 'multiple-choice', 'yes-no'],
      default: 'text'
    },
    options: [String],
    required: Boolean
  }]
}, {
  timestamps: true
});

// Create slug before saving
jobSchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim() + '-' + Date.now();
  }
  next();
});

// Text search index
jobSchema.index({ title: 'text', description: 'text', 'skills.name': 'text' });

// Compound indexes for efficient querying
jobSchema.index({ status: 1, createdAt: -1 });
jobSchema.index({ category: 1, jobType: 1 });
jobSchema.index({ 'location.city': 1, 'location.country': 1 });

export default mongoose.model('Job', jobSchema);
