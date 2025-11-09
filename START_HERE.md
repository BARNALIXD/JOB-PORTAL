# 🚀 START HERE - JobPortal Application

Welcome to your **JobPortal** - a complete, production-ready fullstack job portal application!

## 📖 What You Have

A comprehensive job portal web application with:
- ✅ **User authentication** for job seekers and recruiters
- ✅ **Advanced job search** with filters and AI recommendations
- ✅ **One-click applications** with resume uploads
- ✅ **Video interviews** using WebRTC
- ✅ **Real-time notifications** via Socket.io
- ✅ **Analytics dashboards** for all user types
- ✅ **Multi-language support** (EN, ES, FR)
- ✅ **Mobile responsive** design
- ✅ **SEO optimized** with React Helmet

## 🎯 Quick Navigation

### 📚 Documentation Files

| File | Purpose | When to Use |
|------|---------|-------------|
| **[QUICKSTART.md](QUICKSTART.md)** | 5-minute setup guide | First time setup, want to run ASAP |
| **[SETUP_GUIDE.md](SETUP_GUIDE.md)** | Detailed setup instructions | Need step-by-step help, troubleshooting |
| **[README.md](README.md)** | Complete documentation | Understanding features, deployment |
| **[FEATURES.md](FEATURES.md)** | All implemented features | See what's available |
| **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** | Code organization | Understanding codebase |
| **[API_EXAMPLES.md](API_EXAMPLES.md)** | API testing examples | Testing backend endpoints |
| **[SUMMARY.md](SUMMARY.md)** | Project overview | Quick reference |

## ⚡ Get Started in 3 Steps

### Step 1: Prerequisites ✓
Make sure you have:
- **Node.js** (v16+) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community)
- A code editor (VS Code recommended)

### Step 2: Quick Setup 🔧
```bash
# 1. Install dependencies
cd server && npm install
cd ../client && npm install

# 2. Create environment files
# Copy .env.example to .env in both server/ and client/

# 3. Create uploads folder
cd server && mkdir uploads

# 4. Start MongoDB
mongod
```

### Step 3: Run the App 🎉
```bash
# Terminal 1 - Start Backend
cd server
npm run dev

# Terminal 2 - Start Frontend
cd client
npm run dev
```

**Access the app:** http://localhost:5173

## 📁 Project Structure

```
JOBPORTALL/
│
├── 📂 client/              # React Frontend (Port 5173)
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── store/         # State management
│   │   └── lib/           # API & utilities
│   └── package.json
│
├── 📂 server/              # Node.js Backend (Port 5000)
│   ├── models/            # Database schemas
│   ├── routes/            # API endpoints
│   ├── middleware/        # Auth, uploads, etc.
│   ├── socket/            # WebSocket handlers
│   └── package.json
│
└── 📄 Documentation files
```

## 🎓 Learning Path

### For Beginners
1. Read **[QUICKSTART.md](QUICKSTART.md)** to get running
2. Explore the app in your browser
3. Check **[FEATURES.md](FEATURES.md)** to see what's possible
4. Read **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** to understand code organization

### For Developers
1. Follow **[SETUP_GUIDE.md](SETUP_GUIDE.md)** for detailed setup
2. Review **[API_EXAMPLES.md](API_EXAMPLES.md)** for API testing
3. Read **[README.md](README.md)** for complete technical details
4. Explore the codebase following **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)**

## 🔑 Key Features to Test

### As a Job Seeker:
1. Register an account
2. Upload your resume
3. Search for jobs with filters
4. Save interesting jobs
5. Apply with one click
6. Check AI job recommendations
7. Track your applications
8. View analytics dashboard

### As a Recruiter:
1. Register as recruiter
2. Create company profile
3. Post a job with rich description
4. View applicants
5. Schedule video interviews
6. Update application statuses
7. View analytics and metrics
8. Get candidate recommendations

## 🛠️ Tech Stack

**Frontend:** React + Vite + Tailwind CSS
**Backend:** Node.js + Express + MongoDB
**Real-time:** Socket.io
**Auth:** JWT
**File Upload:** Multer
**Video:** WebRTC
**AI:** Natural NLP

## 📊 Application Flow

```
1. User Registration/Login
   ↓
2. Profile Setup (resume, skills, experience)
   ↓
3. Job Search / Job Posting
   ↓
4. Applications / Candidate Review
   ↓
5. Interview Scheduling
   ↓
6. Video Interview
   ↓
7. Hiring Decision
```

## 🔐 Default Ports

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000
- **MongoDB:** mongodb://localhost:27017

## 🎯 Next Actions

Choose your path:

### Just Want to Run It?
→ Go to **[QUICKSTART.md](QUICKSTART.md)**

### Need Detailed Setup Help?
→ Go to **[SETUP_GUIDE.md](SETUP_GUIDE.md)**

### Want to Understand Everything?
→ Go to **[README.md](README.md)**

### Ready to Test APIs?
→ Go to **[API_EXAMPLES.md](API_EXAMPLES.md)**

### Want to See All Features?
→ Go to **[FEATURES.md](FEATURES.md)**

## 💡 Common Tasks

### Start Development
```bash
# Option 1: Run separately
cd server && npm run dev  # Terminal 1
cd client && npm run dev  # Terminal 2

# Option 2: Run together (if you installed concurrently)
npm run dev
```

### Build for Production
```bash
cd client
npm run build
# Output in client/dist/
```

### Test the API
```bash
# Health check
curl http://localhost:5000/api/health

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456","firstName":"Test","lastName":"User","role":"jobseeker"}'
```

## 🆘 Getting Help

### Something Not Working?

1. **Check Prerequisites**
   - Node.js installed? `node --version`
   - MongoDB running? `mongosh`
   - Dependencies installed? `npm install`

2. **Check Environment Files**
   - `.env` exists in server/?
   - `.env` exists in client/?
   - MongoDB URI correct?

3. **Check Logs**
   - Server terminal for backend errors
   - Browser console (F12) for frontend errors

4. **Common Issues**
   - Port in use? Change PORT in .env
   - MongoDB not connecting? Check if mongod is running
   - Module not found? Run `npm install` again

### Troubleshooting Guide
See **[SETUP_GUIDE.md](SETUP_GUIDE.md)** → Troubleshooting section

## 📝 Customization

Want to customize? Here's where to start:

- **Colors/Theme:** `client/tailwind.config.js`
- **Branding:** Search for "JobPortal" and replace
- **Languages:** `client/src/i18n.js`
- **Job Categories:** Modify job posting form
- **Email Templates:** `server/utils/notifications.js`

## 🚀 Deployment

Ready to deploy? See deployment section in **[README.md](README.md)**

Recommended platforms:
- **Frontend:** Vercel, Netlify
- **Backend:** Render, Railway, Heroku
- **Database:** MongoDB Atlas

## ✨ Features Highlight

- 🔐 Secure authentication with JWT
- 🤖 AI-powered job matching
- 📹 Built-in video interviews
- 📱 Fully mobile responsive
- 🌍 Multi-language support
- 📊 Analytics dashboards
- ⚡ Real-time notifications
- 🎨 Modern, clean UI
- 🔍 SEO optimized
- 📈 Scalable architecture

## 🎓 What You'll Learn

By exploring this codebase, you'll learn:
- Full-stack MERN development
- JWT authentication
- File uploads
- WebRTC video calling
- Socket.io real-time features
- MongoDB with Mongoose
- React state management
- API design
- Security best practices
- Deployment strategies

## 📞 Support

- **Documentation Issues?** Check all .md files
- **Code Questions?** Comments are in the code
- **Bugs?** Check server/client terminal logs
- **Features?** See FEATURES.md

## �� You're Ready!

Your fully functional job portal is ready to run. Pick your path above and get started!

**Happy Coding!** 🚀

---

**Quick Links:**
- [5-Minute Setup](QUICKSTART.md)
- [Detailed Guide](SETUP_GUIDE.md)
- [All Features](FEATURES.md)
- [API Examples](API_EXAMPLES.md)
- [Full Docs](README.md)
