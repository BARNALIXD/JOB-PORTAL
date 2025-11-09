# JobPortal - System Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (React)                          │
│                    http://localhost:5173                        │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │  Pages   │  │Components│  │  Store   │  │   Lib    │       │
│  │          │  │          │  │ (Zustand)│  │ (API/WS) │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
│                                                                 │
│  React Router │ Tailwind CSS │ Axios │ Socket.io Client        │
└─────────────────────────────────────────────────────────────────┘
                               │
                               │ HTTP/WebSocket
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                    SERVER (Node.js/Express)                     │
│                    http://localhost:5000                        │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │  Routes  │  │Middleware│  │  Socket  │  │  Utils   │       │
│  │  (API)   │  │Auth/Upload│ │Handlers  │  │          │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
│                                                                 │
│  Express │ JWT │ Multer │ Socket.io │ Helmet │ CORS           │
└─────────────────────────────────────────────────────────────────┘
                               │
                               │ Mongoose
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB)                           │
│                 mongodb://localhost:27017                       │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │  Users   │  │   Jobs   │  │Applications│ │Notifications│    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

## Component Architecture

### Frontend Architecture

```
src/
├── main.jsx ──────────► App.jsx ──────────► Routes
│                            │
│                            ├──► MainLayout
│                            │    ├── Navbar
│                            │    ├── <Outlet> (Pages)
│                            │    └── Footer
│                            │
│                            └──► DashboardLayout
│                                 ├── Navbar
│                                 └── <Outlet> (Dashboard Pages)
│
├── store/
│   └── authStore.js ──────► Zustand State
│
├── lib/
│   ├── api.js ────────────► Axios Instance & API Methods
│   └── socket.js ─────────► Socket.io Client Service
│
└── i18n.js ───────────────► i18next Configuration
```

### Backend Architecture

```
server.js
    │
    ├──► Express App Setup
    │    ├── Middleware (cors, helmet, compression, morgan)
    │    ├── Body parsers
    │    └── Static file serving
    │
    ├──► MongoDB Connection (Mongoose)
    │
    ├──► Socket.io Server Setup
    │    └── socket/handlers.js
    │
    └──► API Routes
         ├── /api/auth ──────────► routes/auth.js
         ├── /api/jobs ──────────► routes/jobs.js
         ├── /api/applications ──► routes/applications.js
         ├── /api/users ─────────► routes/users.js
         ├── /api/recommendations ► routes/recommendations.js
         ├── /api/analytics ─────► routes/analytics.js
         ├── /api/video ─────────► routes/video.js
         └── /api/notifications ─► routes/notifications.js
```

## Data Flow Diagrams

### User Authentication Flow

```
┌─────────┐         ┌─────────┐         ┌─────────┐
│ Client  │         │ Server  │         │Database │
└────┬────┘         └────┬────┘         └────┬────┘
     │                   │                   │
     │ POST /register    │                   │
     ├──────────────────►│                   │
     │                   │ Hash password     │
     │                   │ Create user       │
     │                   ├──────────────────►│
     │                   │                   │
     │                   │◄──────────────────┤
     │                   │ Generate JWT      │
     │◄──────────────────┤                   │
     │ {token, user}     │                   │
     │                   │                   │
     │ Store token       │                   │
     │ in localStorage   │                   │
     │                   │                   │
     │ Subsequent        │                   │
     │ requests with     │                   │
     │ Bearer token      │                   │
     ├──────────────────►│                   │
     │                   │ Verify JWT        │
     │                   │                   │
```

### Job Application Flow

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│Job Seeker│    │  Server  │    │ Database │    │Recruiter │
└────┬─────┘    └────┬─────┘    └────┬─────┘    └────┬─────┘
     │               │               │               │
     │ Apply to job  │               │               │
     ├──────────────►│               │               │
     │               │ Create app    │               │
     │               ├──────────────►│               │
     │               │               │               │
     │               │ Increment     │               │
     │               │ job app count │               │
     │               ├──────────────►│               │
     │               │               │               │
     │               │ Create        │               │
     │               │ notification  │               │
     │               ├──────────────►│               │
     │               │               │               │
     │               │ Emit Socket   │               │
     │               │ event         │               │
     │               ├───────────────┼──────────────►│
     │◄──────────────┤               │               │
     │ Success       │               │               │
     │               │               │               │
```

### Video Interview Flow

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│Applicant │    │  Server  │    │ Socket.io│    │Recruiter │
└────┬─────┘    └────┬─────┘    └────┬─────┘    └────┬─────┘
     │               │               │               │
     │ Create room   │               │               │
     ├──────────────►│               │               │
     │               │ Generate      │               │
     │               │ room ID       │               │
     │◄──────────────┤               │               │
     │ {roomId}      │               │               │
     │               │               │               │
     │ Join room     │               │               │
     ├───────────────┼──────────────►│               │
     │               │               │               │
     │               │               │ Join room     │
     │               │               │◄──────────────┤
     │               │               │               │
     │               │               │ user-joined   │
     │◄──────────────┼───────────────┤               │
     │               │               ├──────────────►│
     │               │               │               │
     │ WebRTC offer  │               │               │
     ├───────────────┼──────────────►┼──────────────►│
     │               │               │               │
     │               │               │ WebRTC answer │
     │◄──────────────┼───────────────┼───────────────┤
     │               │               │               │
     │◄──────────────┼─ ICE candidates ─────────────►│
     │               │               │               │
     │◄══════════════════ P2P Video Stream ══════════►│
     │               │               │               │
```

## Request/Response Flow

### API Request Lifecycle

```
1. Client Request
   ↓
2. CORS Middleware (verify origin)
   ↓
3. Body Parser (parse JSON)
   ↓
4. Morgan Logger (log request)
   ↓
5. Route Handler
   ↓
6. Authentication Middleware (if protected)
   ├─► Verify JWT
   ├─► Decode user ID
   └─► Attach user to req.user
   ↓
7. Authorization Check (role-based)
   ↓
8. Controller Logic
   ├─► Validate input
   ├─► Database operations
   └─► Business logic
   ↓
9. Response
   ├─► Success: { success: true, data: {...} }
   └─► Error: { success: false, message: "..." }
   ↓
10. Compression (gzip response)
    ↓
11. Client receives response
```

## Database Schema Relationships

```
┌─────────────────┐
│      User       │
├─────────────────┤
│ _id             │◄────────┐
│ email           │         │
│ password        │         │
│ role            │         │
│ firstName       │         │
│ lastName        │         │
│ ...             │         │
└─────────────────┘         │
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        │                   │                   │
┌───────▼───────┐  ┌────────▼────────┐  ┌──────▼──────┐
│     Job       │  │  Application    │  │Notification │
├───────────────┤  ├─────────────────┤  ├─────────────┤
│ _id           │  │ _id             │  │ _id         │
│ company ──────┼──┤ job ────────────┼──┤ user        │
│ title         │  │ applicant       │  │ type        │
│ description   │  │ status          │  │ message     │
│ skills        │  │ resume          │  │ read        │
│ salary        │  │ coverLetter     │  └─────────────┘
│ status        │  │ interview       │
│ ...           │  │ ...             │
└───────────────┘  └─────────────────┘
```

## Security Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Security Layers                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  1. Network Level                                       │
│     ├── HTTPS (in production)                           │
│     ├── CORS (allowed origins)                          │
│     └── Rate Limiting (prevent abuse)                   │
│                                                         │
│  2. Application Level                                   │
│     ├── Helmet.js (security headers)                    │
│     ├── Input Validation (express-validator)            │
│     └── XSS Protection                                  │
│                                                         │
│  3. Authentication                                      │
│     ├── JWT (stateless tokens)                          │
│     ├── Password Hashing (bcrypt, 10 rounds)            │
│     └── Token Expiration (7 days)                       │
│                                                         │
│  4. Authorization                                       │
│     ├── Role-based Access Control                       │
│     ├── Resource Ownership Check                        │
│     └── Protected Routes                                │
│                                                         │
│  5. Data Level                                          │
│     ├── Mongoose Schema Validation                      │
│     ├── File Type Validation                            │
│     ├── File Size Limits                                │
│     └── Sensitive Data Exclusion                        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Real-Time Communication

```
┌──────────────────────────────────────────────────────────┐
│                Socket.io Event Flow                      │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  Client                    Server                        │
│    │                          │                          │
│    │ socket.connect()         │                          │
│    ├─────────────────────────►│                          │
│    │                          │ on('connection')         │
│    │                          │                          │
│    │ emit('authenticate')     │                          │
│    ├─────────────────────────►│                          │
│    │                          │ socket.join(userId)      │
│    │                          │                          │
│    │                          │ New job posted           │
│    │                          │ io.emit('new-job')       │
│    │◄─────────────────────────┤                          │
│    │ on('new-job')            │                          │
│    │ Show notification        │                          │
│    │                          │                          │
│    │ emit('join-video-room')  │                          │
│    ├─────────────────────────►│                          │
│    │                          │ socket.join(roomId)      │
│    │                          │ socket.to(room).emit()   │
│    │                          │                          │
└──────────────────────────────────────────────────────────┘
```

## File Upload Flow

```
Client                Server              File System
  │                     │                     │
  │ Select file         │                     │
  │ (resume/avatar)     │                     │
  │                     │                     │
  │ POST /upload        │                     │
  ├────────────────────►│                     │
  │ multipart/form-data │                     │
  │                     │                     │
  │                     │ Multer middleware   │
  │                     │ - Validate type     │
  │                     │ - Check size        │
  │                     │ - Generate filename │
  │                     │                     │
  │                     │ Save file           │
  │                     ├────────────────────►│
  │                     │                     │
  │                     │ Update database     │
  │                     │ with file path      │
  │                     │                     │
  │◄────────────────────┤                     │
  │ {url, filename}     │                     │
  │                     │                     │
```

## State Management (Frontend)

```
┌──────────────────────────────────────────────┐
│            Zustand Auth Store                │
├──────────────────────────────────────────────┤
│                                              │
│  State:                                      │
│  ├── user: {...}                             │
│  ├── token: "..."                            │
│  ├── loading: false                          │
│  └── error: null                             │
│                                              │
│  Actions:                                    │
│  ├── login(credentials)                      │
│  ├── register(userData)                      │
│  ├── logout()                                │
│  ├── updateUser(data)                        │
│  └── refreshUser()                           │
│                                              │
│  Persistence:                                │
│  └── localStorage                            │
│      ├── token                               │
│      └── user                                │
│                                              │
└──────────────────────────────────────────────┘
         ▲                    │
         │                    │
         └────────────────────┘
         Used by components
```

## API Endpoint Organization

```
/api
├── /auth
│   ├── POST   /register
│   ├── POST   /login
│   ├── GET    /me
│   ├── PUT    /profile
│   └── PUT    /change-password
│
├── /jobs
│   ├── GET    /
│   ├── GET    /:id
│   ├── POST   /
│   ├── PUT    /:id
│   ├── DELETE /:id
│   ├── POST   /:id/save
│   └── GET    /user/saved
│
├── /applications
│   ├── POST   /
│   ├── GET    /my-applications
│   ├── GET    /job/:jobId
│   ├── GET    /:id
│   ├── PUT    /:id/status
│   └── POST   /:id/schedule-interview
│
├── /recommendations
│   ├── GET    /
│   ├── GET    /similar/:jobId
│   └── GET    /candidates/:jobId
│
├── /analytics
│   ├── GET    /recruiter/dashboard
│   ├── GET    /jobseeker/dashboard
│   └── GET    /admin/dashboard
│
├── /video
│   ├── POST   /create-room
│   ├── GET    /room/:roomId
│   ├── POST   /end-interview
│   └── GET    /ice-servers
│
└── /notifications
    ├── GET    /
    ├── PUT    /:id/read
    ├── PUT    /mark-all-read
    └── DELETE /:id
```

## Technology Stack Layers

```
┌─────────────────────────────────────────────┐
│           Presentation Layer                │
│  React, Tailwind CSS, Framer Motion         │
└─────────────────┬───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│          Application Layer                  │
│  React Router, Zustand, i18next             │
└─────────────────┬───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│          Communication Layer                │
│  Axios, Socket.io Client                    │
└─────────────────┬───────────────────────────┘
                  │
                  │ HTTP/WebSocket
                  │
┌─────────────────▼───────────────────────────┐
│             API Layer                       │
│  Express.js, Routes, Middleware             │
└─────────────────┬───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│          Business Logic Layer               │
│  Controllers, Services, Utilities           │
└─────────────────┬───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│          Data Access Layer                  │
│  Mongoose Models, Schemas                   │
└─────────────────┬───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│           Database Layer                    │
│  MongoDB                                    │
└─────────────────────────────────────────────┘
```

## Deployment Architecture (Production)

```
┌────────────────────────────────────────────────┐
│                   CDN                          │
│         (Static Assets Delivery)               │
└───────────────────┬────────────────────────────┘
                    │
┌───────────────────▼────────────────────────────┐
│              Frontend Host                     │
│          (Vercel/Netlify)                      │
│         React Build (Static)                   │
└───────────────────┬────────────────────────────┘
                    │ HTTPS
┌───────────────────▼────────────────────────────┐
│            Load Balancer                       │
└───────────────────┬────────────────────────────┘
                    │
         ┌──────────┴──────────┐
         │                     │
┌────────▼─────┐      ┌────────▼─────┐
│Backend Server│      │Backend Server│
│  (Node.js)   │      │  (Node.js)   │
│  Port 5000   │      │  Port 5000   │
└────────┬─────┘      └────────┬─────┘
         │                     │
         └──────────┬──────────┘
                    │
┌───────────────────▼────────────────────────────┐
│           MongoDB Atlas                        │
│        (Managed Database)                      │
│         Replica Set (HA)                       │
└────────────────────────────────────────────────┘
```

This architecture ensures:
- ✅ Scalability
- ✅ High Availability
- ✅ Security
- ✅ Performance
- ✅ Maintainability
