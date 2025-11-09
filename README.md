# JobPortal - Full Stack Job Portal Application

A comprehensive, feature-rich job portal web application built with the MERN stack (MongoDB, Express.js, React, Node.js). This platform connects job seekers with recruiters through intelligent matching, video interviews, and real-time notifications.

## Features

### For Job Seekers
- **User Authentication** - Secure registration and login with JWT
- **Advanced Job Search** - Filter by category, location, salary, experience level, job type
- **AI-Driven Recommendations** - Get personalized job matches based on your profile
- **One-Click Applications** - Apply to jobs quickly with saved profile data
- **Resume Management** - Upload and manage your resume
- **Real-Time Job Alerts** - Get notified when matching jobs are posted
- **Save Jobs** - Bookmark interesting positions for later
- **Application Tracking** - Monitor all your applications in one dashboard
- **Video Interviews** - Built-in WebRTC video interview functionality
- **Multi-Language Support** - Available in English, Spanish, and French
- **Mobile Responsive** - Fully functional on all devices

### For Recruiters
- **Job Posting** - Create rich job descriptions with requirements and benefits
- **Application Management** - Review, shortlist, and manage candidates
- **Candidate Recommendations** - AI suggests matching candidates for your jobs
- **Analytics Dashboard** - Track job views, applications, and hiring metrics
- **Video Interviews** - Conduct virtual interviews directly in the platform
- **Company Profile** - Showcase your company with videos, images, and social media links
- **Applicant Tracking** - Full ATS functionality with notes and status tracking
- **Screening Questions** - Add custom questions to filter applicants

### Technical Features
- **WebRTC Video Interviews** - Built-in video calling with screen sharing support
- **Real-Time Notifications** - Socket.io powered instant updates
- **SEO Optimized** - Meta tags, semantic HTML, and sitemap generation
- **Advanced Search** - Full-text search with MongoDB text indexes
- **File Upload** - Resume and image upload with validation
- **Email Notifications** - Automated email alerts for important events
- **Rate Limiting** - API protection against abuse
- **Security** - Helmet.js, CORS, input validation, and XSS protection

## Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Zustand** - State management
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **React Helmet Async** - SEO meta tag management
- **React i18next** - Internationalization
- **Socket.io Client** - Real-time communication
- **React Hot Toast** - Toast notifications
- **React Quill** - Rich text editor
- **Recharts** - Data visualization
- **Framer Motion** - Animations
- **Simple Peer** - WebRTC wrapper

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Socket.io** - Real-time WebSocket server
- **Multer** - File upload handling
- **Bcrypt.js** - Password hashing
- **Natural** - Natural language processing for job matching
- **Nodemailer** - Email sending
- **Helmet** - Security headers
- **Morgan** - Request logging
- **Express Validator** - Input validation
- **Compression** - Response compression

## Project Structure

```
JOBPORTALL/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── layouts/       # Layout components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Zustand stores
│   │   ├── lib/           # Utilities and API
│   │   ├── i18n.js        # Internationalization config
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── package.json
│   └── vite.config.js
├── server/                # Node.js backend
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── socket/           # Socket.io handlers
│   ├── utils/            # Utility functions
│   ├── server.js         # Server entry point
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd JOBPORTALL
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in the server directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jobportal
JWT_SECRET=your-super-secret-jwt-key-change-this
CLIENT_URL=http://localhost:5173
NODE_ENV=development

# Optional: Email configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Optional: Cloudinary for file uploads
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

Create uploads directory:
```bash
mkdir uploads
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```

Create a `.env` file in the client directory:
```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Start MongoDB
Make sure MongoDB is running:
```bash
mongod
```

### 5. Run the Application

**Start Backend (from server directory):**
```bash
npm run dev
```

**Start Frontend (from client directory):**
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Socket.io: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Jobs
- `GET /api/jobs` - Get all jobs (with filters)
- `GET /api/jobs/:id` - Get job by ID
- `POST /api/jobs` - Create job (recruiter only)
- `PUT /api/jobs/:id` - Update job (recruiter only)
- `DELETE /api/jobs/:id` - Delete job (recruiter only)
- `POST /api/jobs/:id/save` - Save/unsave job
- `GET /api/jobs/user/saved` - Get saved jobs
- `GET /api/jobs/recruiter/my-jobs` - Get recruiter's jobs

### Applications
- `POST /api/applications` - Apply for job
- `GET /api/applications/my-applications` - Get user's applications
- `GET /api/applications/job/:jobId` - Get job applications (recruiter)
- `GET /api/applications/:id` - Get application details
- `PUT /api/applications/:id/status` - Update application status
- `POST /api/applications/:id/schedule-interview` - Schedule interview
- `PUT /api/applications/:id/withdraw` - Withdraw application

### Recommendations
- `GET /api/recommendations` - Get job recommendations
- `GET /api/recommendations/similar/:jobId` - Get similar jobs
- `GET /api/recommendations/candidates/:jobId` - Get recommended candidates

### Analytics
- `GET /api/analytics/recruiter/dashboard` - Recruiter analytics
- `GET /api/analytics/jobseeker/dashboard` - Job seeker analytics
- `GET /api/analytics/admin/dashboard` - Admin analytics

### Video Interviews
- `POST /api/video/create-room` - Create video room
- `GET /api/video/room/:roomId` - Join video room
- `POST /api/video/end-interview` - End interview
- `GET /api/video/ice-servers` - Get STUN/TURN servers

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/mark-all-read` - Mark all as read
- `DELETE /api/notifications/:id` - Delete notification

## Socket.io Events

### Client to Server
- `authenticate` - Authenticate user
- `subscribe-job-alerts` - Subscribe to job alerts
- `join-video-room` - Join video interview room
- `leave-video-room` - Leave video room
- `video-offer` - Send WebRTC offer
- `video-answer` - Send WebRTC answer
- `ice-candidate` - Send ICE candidate

### Server to Client
- `new-job` - New job posted
- `new-application` - New application received
- `application-update` - Application status updated
- `interview-scheduled` - Interview scheduled
- `user-joined` - User joined video room
- `user-left` - User left video room
- `video-offer` - Receive WebRTC offer
- `video-answer` - Receive WebRTC answer
- `ice-candidate` - Receive ICE candidate

## Key Features Implementation

### AI Job Matching
The recommendation system uses:
- **TF-IDF** for content similarity
- **Skills matching** - Compares user skills with job requirements
- **Experience level matching** - Matches years of experience with job requirements
- **Location preferences** - Considers user's preferred locations
- **Job type preferences** - Matches preferred employment types
- **Salary expectations** - Compares salary ranges

### Video Interviews
Built with WebRTC using SimplePeer:
- Peer-to-peer video/audio streaming
- Screen sharing support
- Connection status indicators
- Toggle video/audio
- Recording capability (can be extended)

### Real-Time Notifications
Socket.io provides:
- Instant job alerts
- Application status updates
- New applicant notifications
- Interview scheduling alerts
- Connection status tracking

## Deployment

### Backend Deployment (e.g., Heroku, Railway, Render)
1. Set environment variables in your hosting platform
2. Update CORS settings for production domain
3. Configure MongoDB Atlas or hosted MongoDB
4. Deploy using Git or Docker

### Frontend Deployment (e.g., Vercel, Netlify)
1. Update `VITE_API_URL` to production backend URL
2. Build the app: `npm run build`
3. Deploy the `dist` folder

### Environment Variables for Production
Update these for production:
```env
NODE_ENV=production
MONGODB_URI=<your-mongodb-atlas-url>
CLIENT_URL=<your-frontend-url>
JWT_SECRET=<strong-random-secret>
```

## Security Features

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - Bcrypt with salt rounds
- **Input Validation** - Express-validator for all inputs
- **Rate Limiting** - Prevents API abuse
- **Helmet.js** - Security headers
- **CORS** - Configured for allowed origins
- **File Upload Validation** - Type and size restrictions
- **XSS Protection** - Sanitized user inputs
- **SQL Injection Prevention** - Mongoose parameterized queries

## Performance Optimizations

- **Database Indexing** - Optimized queries with indexes
- **Response Compression** - Gzip compression
- **Image Optimization** - Size limits and format restrictions
- **Lazy Loading** - Code splitting in React
- **Caching** - Browser caching headers
- **Connection Pooling** - MongoDB connection optimization

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Create an issue in the repository
- Email: support@jobportal.com

## Acknowledgments

- React and the React team
- MongoDB and Mongoose
- Socket.io team
- All open-source contributors

---

**Built with ❤️ using the MERN Stack**
