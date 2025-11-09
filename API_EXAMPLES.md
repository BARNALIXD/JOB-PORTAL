# JobPortal - API Testing Examples

This document provides example API requests you can use to test the application.

## Base URL
```
http://localhost:5000/api
```

## Authentication Examples

### 1. Register a Job Seeker
```bash
POST /api/auth/register
Content-Type: application/json

{
  "email": "jobseeker@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "jobseeker",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "email": "jobseeker@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "jobseeker"
  }
}
```

### 2. Register a Recruiter
```bash
POST /api/auth/register
Content-Type: application/json

{
  "email": "recruiter@company.com",
  "password": "password123",
  "firstName": "Jane",
  "lastName": "Smith",
  "role": "recruiter",
  "phone": "+1234567891",
  "company": {
    "name": "Tech Corp",
    "description": "Leading technology company",
    "website": "https://techcorp.com",
    "industry": "Technology"
  }
}
```

### 3. Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "jobseeker@example.com",
  "password": "password123"
}
```

### 4. Get Current User
```bash
GET /api/auth/me
Authorization: Bearer YOUR_TOKEN_HERE
```

### 5. Update Profile
```bash
PUT /api/auth/profile
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "skills": ["JavaScript", "React", "Node.js"],
  "experience": [
    {
      "title": "Senior Developer",
      "company": "ABC Inc",
      "location": "New York",
      "startDate": "2020-01-01",
      "endDate": "2023-12-31",
      "current": false,
      "description": "Developed web applications"
    }
  ],
  "education": [
    {
      "degree": "Bachelor of Science",
      "institution": "University of Technology",
      "field": "Computer Science",
      "startDate": "2015-09-01",
      "endDate": "2019-06-01",
      "current": false
    }
  ],
  "preferredJobTypes": ["full-time", "remote"],
  "preferredLocations": ["New York", "Remote"],
  "expectedSalary": {
    "min": 80000,
    "max": 120000,
    "currency": "USD"
  }
}
```

## Job Examples

### 1. Create a Job (Recruiter Only)
```bash
POST /api/jobs
Authorization: Bearer RECRUITER_TOKEN
Content-Type: application/json

{
  "title": "Senior Full Stack Developer",
  "description": "<p>We are looking for an experienced Full Stack Developer...</p>",
  "shortDescription": "Join our team as a Senior Full Stack Developer",
  "location": {
    "type": "hybrid",
    "city": "San Francisco",
    "state": "CA",
    "country": "USA",
    "address": "123 Tech Street"
  },
  "jobType": "full-time",
  "experienceLevel": "senior",
  "salary": {
    "min": 120000,
    "max": 180000,
    "currency": "USD",
    "period": "yearly",
    "negotiable": true
  },
  "skills": [
    {
      "name": "React",
      "required": true,
      "level": "advanced"
    },
    {
      "name": "Node.js",
      "required": true,
      "level": "advanced"
    },
    {
      "name": "MongoDB",
      "required": true,
      "level": "intermediate"
    }
  ],
  "requirements": [
    "5+ years of experience in full stack development",
    "Strong knowledge of React and Node.js",
    "Experience with MongoDB or similar databases",
    "Excellent problem-solving skills"
  ],
  "responsibilities": [
    "Design and develop web applications",
    "Write clean, maintainable code",
    "Collaborate with team members",
    "Mentor junior developers"
  ],
  "benefits": [
    "Health insurance",
    "401(k) matching",
    "Flexible work hours",
    "Remote work options"
  ],
  "category": "Technology",
  "tags": ["javascript", "react", "nodejs", "mongodb"],
  "openings": 2,
  "applicationDeadline": "2024-12-31",
  "videoInterviewEnabled": true,
  "screeningQuestions": [
    {
      "question": "How many years of React experience do you have?",
      "type": "text",
      "required": true
    },
    {
      "question": "Are you available to start within 2 weeks?",
      "type": "yes-no",
      "required": true
    }
  ]
}
```

### 2. Get All Jobs (with filters)
```bash
GET /api/jobs?search=developer&category=Technology&jobType=full-time&experienceLevel=senior&city=San Francisco&salaryMin=100000&page=1&limit=20
```

### 3. Get Single Job
```bash
GET /api/jobs/JOB_ID_HERE
```

### 4. Update Job
```bash
PUT /api/jobs/JOB_ID_HERE
Authorization: Bearer RECRUITER_TOKEN
Content-Type: application/json

{
  "status": "active",
  "featured": true,
  "urgent": true
}
```

### 5. Save/Unsave Job
```bash
POST /api/jobs/JOB_ID_HERE/save
Authorization: Bearer USER_TOKEN
```

### 6. Get Saved Jobs
```bash
GET /api/jobs/user/saved
Authorization: Bearer USER_TOKEN
```

### 7. Get My Jobs (Recruiter)
```bash
GET /api/jobs/recruiter/my-jobs?status=active&page=1&limit=10
Authorization: Bearer RECRUITER_TOKEN
```

## Application Examples

### 1. Apply for a Job
```bash
POST /api/applications
Authorization: Bearer JOBSEEKER_TOKEN
Content-Type: application/json

{
  "jobId": "JOB_ID_HERE",
  "coverLetter": "I am excited to apply for this position...",
  "screeningAnswers": [
    {
      "question": "How many years of React experience do you have?",
      "answer": "5 years"
    },
    {
      "question": "Are you available to start within 2 weeks?",
      "answer": "Yes"
    }
  ]
}
```

### 2. Get My Applications (Job Seeker)
```bash
GET /api/applications/my-applications?status=pending&page=1&limit=20
Authorization: Bearer JOBSEEKER_TOKEN
```

### 3. Get Job Applications (Recruiter)
```bash
GET /api/applications/job/JOB_ID_HERE?status=pending&page=1&limit=20
Authorization: Bearer RECRUITER_TOKEN
```

### 4. Update Application Status (Recruiter)
```bash
PUT /api/applications/APPLICATION_ID/status
Authorization: Bearer RECRUITER_TOKEN
Content-Type: application/json

{
  "status": "shortlisted",
  "comment": "Great candidate, moving to interview stage",
  "rating": {
    "technical": 4,
    "communication": 5,
    "cultural": 4,
    "overall": 4.5
  }
}
```

### 5. Schedule Interview
```bash
POST /api/applications/APPLICATION_ID/schedule-interview
Authorization: Bearer RECRUITER_TOKEN
Content-Type: application/json

{
  "date": "2024-02-15",
  "time": "14:00",
  "type": "video",
  "meetingLink": "https://meet.example.com/interview-room-123",
  "interviewers": ["RECRUITER_ID_HERE"]
}
```

### 6. Withdraw Application (Job Seeker)
```bash
PUT /api/applications/APPLICATION_ID/withdraw
Authorization: Bearer JOBSEEKER_TOKEN
```

## Recommendation Examples

### 1. Get Job Recommendations (Job Seeker)
```bash
GET /api/recommendations?limit=20
Authorization: Bearer JOBSEEKER_TOKEN
```

**Response includes match scores:**
```json
{
  "success": true,
  "recommendations": [
    {
      "_id": "...",
      "title": "Senior Full Stack Developer",
      "matchScore": 85,
      "company": {...},
      "location": {...}
    }
  ]
}
```

### 2. Get Similar Jobs
```bash
GET /api/recommendations/similar/JOB_ID_HERE?limit=5
```

### 3. Get Recommended Candidates (Recruiter)
```bash
GET /api/recommendations/candidates/JOB_ID_HERE?limit=20
Authorization: Bearer RECRUITER_TOKEN
```

## Analytics Examples

### 1. Recruiter Analytics
```bash
GET /api/analytics/recruiter/dashboard?period=30
Authorization: Bearer RECRUITER_TOKEN
```

**Response:**
```json
{
  "success": true,
  "analytics": {
    "overview": {
      "totalJobs": 15,
      "activeJobs": 10,
      "closedJobs": 5,
      "totalApplications": 250,
      "newApplications": 45,
      "avgTimeToHire": 21
    },
    "applicationsByStatus": [...],
    "applicationsOverTime": [...],
    "topJobs": [...],
    "jobViews": {...}
  }
}
```

### 2. Job Seeker Analytics
```bash
GET /api/analytics/jobseeker/dashboard?period=30
Authorization: Bearer JOBSEEKER_TOKEN
```

### 3. Admin Analytics
```bash
GET /api/analytics/admin/dashboard?period=30
Authorization: Bearer ADMIN_TOKEN
```

## Video Interview Examples

### 1. Create Video Room
```bash
POST /api/video/create-room
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "applicationId": "APPLICATION_ID_HERE"
}
```

**Response:**
```json
{
  "success": true,
  "roomId": "unique-room-id-uuid",
  "application": {...}
}
```

### 2. Join Video Room
```bash
GET /api/video/room/ROOM_ID_HERE
Authorization: Bearer TOKEN
```

### 3. End Interview
```bash
POST /api/video/end-interview
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "applicationId": "APPLICATION_ID_HERE",
  "duration": 3600,
  "recordingUrl": "https://storage.example.com/recordings/interview-123.mp4"
}
```

### 4. Get ICE Servers
```bash
GET /api/video/ice-servers
Authorization: Bearer TOKEN
```

## Notification Examples

### 1. Get Notifications
```bash
GET /api/notifications?page=1&limit=20&unreadOnly=false
Authorization: Bearer TOKEN
```

### 2. Mark as Read
```bash
PUT /api/notifications/NOTIFICATION_ID/read
Authorization: Bearer TOKEN
```

### 3. Mark All as Read
```bash
PUT /api/notifications/mark-all-read
Authorization: Bearer TOKEN
```

### 4. Delete Notification
```bash
DELETE /api/notifications/NOTIFICATION_ID
Authorization: Bearer TOKEN
```

## File Upload Examples

### 1. Upload Resume
```bash
POST /api/users/resume
Authorization: Bearer JOBSEEKER_TOKEN
Content-Type: multipart/form-data

resume: [FILE]
```

### 2. Upload Avatar
```bash
POST /api/users/avatar
Authorization: Bearer TOKEN
Content-Type: multipart/form-data

image: [FILE]
```

## Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User",
    "role": "jobseeker"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get Jobs
```bash
curl http://localhost:5000/api/jobs
```

### Get Protected Resource
```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Testing with Postman

1. **Import Collection:**
   - Create a new collection named "JobPortal API"
   - Add environment variable: `baseUrl = http://localhost:5000/api`
   - Add environment variable: `token` (set after login)

2. **Setup Authorization:**
   - In collection settings, set Authorization to "Bearer Token"
   - Use `{{token}}` as the token value

3. **Test Flow:**
   1. Register a job seeker
   2. Register a recruiter
   3. Login as recruiter → Save token
   4. Create a job
   5. Login as job seeker → Save token
   6. Get jobs
   7. Apply for job
   8. Get applications
   9. Update application status

## Common Response Formats

### Success Response
```json
{
  "success": true,
  "data": {...},
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [...]
}
```

### Pagination Response
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

## Rate Limiting

The API includes rate limiting (can be configured):
- Default: 100 requests per 15 minutes per IP
- Exceeded: Returns `429 Too Many Requests`

## Tips for Testing

1. **Save Tokens:** Store JWT tokens from login responses
2. **Use Variables:** In Postman, use environment variables for tokens and IDs
3. **Test Flow:** Follow the user journey (register → login → create/view/update)
4. **Check Logs:** Monitor server console for errors
5. **Browser DevTools:** Use Network tab to see actual requests from frontend

Happy testing! 🧪
