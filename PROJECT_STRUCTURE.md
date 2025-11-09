# JobPortal - Project Structure

## Directory Overview

```
JOBPORTALL/
├── client/                     # React Frontend
│   ├── public/                # Static files
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── layouts/           # Layout components
│   │   │   ├── MainLayout.jsx
│   │   │   └── DashboardLayout.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── dashboard/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── Profile.jsx
│   │   │   │   ├── MyApplications.jsx
│   │   │   │   ├── SavedJobs.jsx
│   │   │   │   ├── PostJob.jsx
│   │   │   │   ├── ManageJobs.jsx
│   │   │   │   ├── Applicants.jsx
│   │   │   │   └── Analytics.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Jobs.jsx
│   │   │   ├── JobDetails.jsx
│   │   │   ├── CompanyProfile.jsx
│   │   │   ├── VideoInterview.jsx
│   │   │   └── NotFound.jsx
│   │   ├── store/             # State management
│   │   │   └── authStore.js
│   │   ├── lib/               # Utilities and services
│   │   │   ├── api.js         # API client
│   │   │   └── socket.js      # Socket.io client
│   │   ├── App.jsx            # Main App component
│   │   ├── main.jsx           # Entry point
│   │   ├── index.css          # Global styles
│   │   └── i18n.js            # Internationalization
│   ├── .env.example           # Environment variables template
│   ├── index.html             # HTML template
│   ├── package.json           # Dependencies
│   ├── vite.config.js         # Vite configuration
│   ├── tailwind.config.js     # Tailwind CSS config
│   └── postcss.config.js      # PostCSS config
│
├── server/                     # Node.js Backend
│   ├── models/                # Mongoose schemas
│   │   ├── User.js
│   │   ├── Job.js
│   │   ├── Application.js
│   │   └── Notification.js
│   ├── routes/                # API routes
│   │   ├── auth.js            # Authentication routes
│   │   ├── jobs.js            # Job routes
│   │   ├── applications.js    # Application routes
│   │   ├── users.js           # User routes
│   │   ├── recommendations.js # AI recommendation routes
│   │   ├── analytics.js       # Analytics routes
│   │   ├── video.js           # Video interview routes
│   │   └── notifications.js   # Notification routes
│   ├── middleware/            # Custom middleware
│   │   ├── auth.js            # Authentication middleware
│   │   └── upload.js          # File upload middleware
│   ├── socket/                # Socket.io handlers
│   │   └── handlers.js        # WebSocket event handlers
│   ├── utils/                 # Utility functions
│   │   └── notifications.js   # Notification helpers
│   ├── uploads/               # File uploads directory
│   ├── .env.example           # Environment variables template
│   ├── server.js              # Server entry point
│   └── package.json           # Dependencies
│
├── .gitignore                 # Git ignore file
├── README.md                  # Main documentation
├── SETUP_GUIDE.md             # Detailed setup instructions
├── QUICKSTART.md              # Quick start guide
├── FEATURES.md                # Feature list
└── PROJECT_STRUCTURE.md       # This file
```

## Key Files Explained

### Frontend (client/)

#### Configuration Files
- **vite.config.js** - Vite bundler configuration, proxy settings
- **tailwind.config.js** - Tailwind CSS theme and customization
- **postcss.config.js** - PostCSS plugins configuration
- **index.html** - HTML template, entry point

#### Source Files (src/)
- **main.jsx** - React app initialization
- **App.jsx** - Main app component with routing
- **index.css** - Global CSS, Tailwind imports
- **i18n.js** - Internationalization configuration

#### Components
- **Navbar.jsx** - Navigation bar with auth state
- **Footer.jsx** - Site footer
- **ProtectedRoute.jsx** - Route protection wrapper

#### Layouts
- **MainLayout.jsx** - Public pages layout (Navbar + Content + Footer)
- **DashboardLayout.jsx** - Dashboard pages layout

#### Pages
- **Home.jsx** - Landing page with hero section
- **Jobs.jsx** - Job listings with filters
- **JobDetails.jsx** - Single job view
- **CompanyProfile.jsx** - Company details page
- **VideoInterview.jsx** - Video interview room
- **auth/Login.jsx** - Login page
- **auth/Register.jsx** - Registration page
- **dashboard/*.jsx** - Dashboard pages

#### State Management (store/)
- **authStore.js** - Zustand store for authentication

#### Utilities (lib/)
- **api.js** - Axios configuration and API methods
- **socket.js** - Socket.io client service

### Backend (server/)

#### Entry Point
- **server.js** - Express server setup, middleware, routes

#### Models (models/)
- **User.js** - User schema (job seekers & recruiters)
- **Job.js** - Job posting schema
- **Application.js** - Job application schema
- **Notification.js** - Notification schema

#### Routes (routes/)
Each route file contains RESTful endpoints:
- **auth.js** - Register, login, profile management
- **jobs.js** - CRUD operations for jobs
- **applications.js** - Application management
- **users.js** - User profiles, file uploads
- **recommendations.js** - AI-powered matching
- **analytics.js** - Dashboard analytics
- **video.js** - Video interview rooms
- **notifications.js** - Notification management

#### Middleware (middleware/)
- **auth.js** - JWT verification, role-based access
- **upload.js** - Multer configuration for file uploads

#### Socket Handlers (socket/)
- **handlers.js** - WebSocket event handlers

#### Utilities (utils/)
- **notifications.js** - Helper functions for notifications

## API Route Structure

### Authentication (`/api/auth`)
- POST `/register` - Register new user
- POST `/login` - Login user
- GET `/me` - Get current user
- PUT `/profile` - Update profile
- PUT `/change-password` - Change password

### Jobs (`/api/jobs`)
- GET `/` - Get all jobs (with filters)
- GET `/:id` - Get job by ID
- POST `/` - Create job
- PUT `/:id` - Update job
- DELETE `/:id` - Delete job
- POST `/:id/save` - Save/unsave job
- GET `/user/saved` - Get saved jobs
- GET `/recruiter/my-jobs` - Get recruiter's jobs
- GET `/meta/categories` - Get job categories
- GET `/meta/stats` - Get job statistics

### Applications (`/api/applications`)
- POST `/` - Apply for job
- GET `/my-applications` - Get user's applications
- GET `/job/:jobId` - Get job applications
- GET `/:id` - Get application details
- PUT `/:id/status` - Update application status
- POST `/:id/schedule-interview` - Schedule interview
- POST `/:id/notes` - Add internal note
- PUT `/:id/withdraw` - Withdraw application

### Recommendations (`/api/recommendations`)
- GET `/` - Get job recommendations
- GET `/similar/:jobId` - Get similar jobs
- GET `/candidates/:jobId` - Get recommended candidates

### Analytics (`/api/analytics`)
- GET `/recruiter/dashboard` - Recruiter analytics
- GET `/jobseeker/dashboard` - Job seeker analytics
- GET `/admin/dashboard` - Admin analytics

### Video (`/api/video`)
- POST `/create-room` - Create video room
- GET `/room/:roomId` - Join video room
- POST `/end-interview` - End interview
- GET `/ice-servers` - Get STUN/TURN servers

### Notifications (`/api/notifications`)
- GET `/` - Get notifications
- PUT `/:id/read` - Mark as read
- PUT `/mark-all-read` - Mark all as read
- DELETE `/:id` - Delete notification
- DELETE `/clear-all` - Clear all read notifications

### Users (`/api/users`)
- POST `/resume` - Upload resume
- POST `/avatar` - Upload avatar
- GET `/:id` - Get user profile
- GET `/recruiter/:id` - Get recruiter profile
- GET `/search/all` - Search users (admin)

## Socket.io Events

### Client → Server
- `authenticate` - User authentication
- `subscribe-job-alerts` - Subscribe to job alerts
- `join-video-room` - Join video room
- `leave-video-room` - Leave video room
- `video-offer` - WebRTC offer
- `video-answer` - WebRTC answer
- `ice-candidate` - ICE candidate
- `toggle-video` - Toggle video
- `toggle-audio` - Toggle audio
- `send-message` - Send chat message
- `typing` - Typing indicator

### Server → Client
- `new-job` - New job posted
- `new-application` - New application received
- `application-update` - Application status updated
- `interview-scheduled` - Interview scheduled
- `user-joined` - User joined video room
- `user-left` - User left video room
- `video-offer` - WebRTC offer received
- `video-answer` - WebRTC answer received
- `ice-candidate` - ICE candidate received
- `peer-video-toggle` - Peer toggled video
- `peer-audio-toggle` - Peer toggled audio
- `receive-message` - Chat message received
- `user-typing` - User typing
- `user-offline` - User went offline

## Database Collections

### users
- User profiles (both job seekers and recruiters)
- Authentication credentials
- Personal information
- Company details (for recruiters)
- Skills, experience, education (for job seekers)

### jobs
- Job postings
- Company information
- Requirements and responsibilities
- Salary information
- Application settings

### applications
- Job applications
- Application status and timeline
- Interview details
- Ratings and feedback
- Internal notes

### notifications
- User notifications
- Notification types
- Read/unread status
- Timestamps

## Environment Variables

### Server (.env)
```env
PORT                    # Server port (default: 5000)
MONGODB_URI             # MongoDB connection string
JWT_SECRET              # JWT signing secret
CLIENT_URL              # Frontend URL
NODE_ENV                # Environment (development/production)
EMAIL_HOST              # SMTP host (optional)
EMAIL_PORT              # SMTP port (optional)
EMAIL_USER              # SMTP username (optional)
EMAIL_PASSWORD          # SMTP password (optional)
CLOUDINARY_*            # Cloudinary config (optional)
```

### Client (.env)
```env
VITE_API_URL           # Backend API URL
VITE_SOCKET_URL        # Socket.io URL (optional)
```

## Dependencies

### Frontend Key Dependencies
- react, react-dom
- react-router-dom
- zustand
- axios
- tailwindcss
- socket.io-client
- react-helmet-async
- react-i18next
- recharts
- framer-motion

### Backend Key Dependencies
- express
- mongoose
- jsonwebtoken
- bcryptjs
- socket.io
- multer
- cors
- helmet
- natural
- nodemailer

## Development Workflow

1. **Backend Development:**
   - Modify models in `server/models/`
   - Add routes in `server/routes/`
   - Update middleware in `server/middleware/`
   - Test with Postman or curl

2. **Frontend Development:**
   - Create/modify components in `client/src/components/`
   - Add pages in `client/src/pages/`
   - Update state in `client/src/store/`
   - Test in browser at http://localhost:5173

3. **Full Stack Features:**
   - Define API endpoint in backend
   - Create frontend API call in `lib/api.js`
   - Implement UI component
   - Add to routing in `App.jsx`

## Build and Deployment

**Frontend Build:**
```bash
cd client
npm run build
# Output: client/dist/
```

**Backend (Production):**
```bash
cd server
npm start
# Serves static files and API
```

For detailed deployment instructions, see [README.md](README.md#deployment).
