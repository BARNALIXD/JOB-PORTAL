# JobPortal - Complete Setup Guide

This guide will walk you through setting up the JobPortal application from scratch.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Quick Start](#quick-start)
3. [Detailed Setup](#detailed-setup)
4. [Database Setup](#database-setup)
5. [Running the Application](#running-the-application)
6. [Testing](#testing)
7. [Troubleshooting](#troubleshooting)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16.0.0 or higher)
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`

- **MongoDB** (v4.4 or higher)
  - Download from: https://www.mongodb.com/try/download/community
  - Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas
  - Verify installation: `mongod --version`

- **npm** or **yarn** (comes with Node.js)
  - Verify installation: `npm --version`

- **Git** (optional, for version control)
  - Download from: https://git-scm.com/

## Quick Start

### 1. Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### 2. Configure Environment Variables

**Backend (.env file in server directory):**
```bash
cd server
cp .env.example .env
```

Edit the `.env` file with your settings:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jobportal
JWT_SECRET=your-super-secret-jwt-key-here
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Frontend (.env file in client directory):**
```bash
cd client
cp .env.example .env
```

Edit the `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Create Required Directories

**Server:**
```bash
cd server
mkdir uploads
```

### 4. Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**Or if you're using MongoDB as a service:**
- Windows: MongoDB should auto-start
- Mac: `brew services start mongodb-community`
- Linux: `sudo systemctl start mongod`

### 5. Run the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 6. Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api
- **API Health Check:** http://localhost:5000/api/health

## Detailed Setup

### Backend Setup (server/)

1. **Install Dependencies:**
   ```bash
   cd server
   npm install
   ```

2. **Environment Configuration:**
   Create a `.env` file in the server directory with the following variables:

   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Database - Choose one:
   # Option 1: Local MongoDB
   MONGODB_URI=mongodb://localhost:27017/jobportal

   # Option 2: MongoDB Atlas (Cloud)
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/jobportal?retryWrites=true&w=majority

   # JWT Secret (IMPORTANT: Change this!)
   JWT_SECRET=generate-a-random-secret-key-here

   # Client URL
   CLIENT_URL=http://localhost:5173

   # Optional: Email Configuration (for sending notifications)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-specific-password
   EMAIL_FROM=JobPortal <noreply@jobportal.com>

   # Optional: Cloudinary (for cloud file storage)
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

3. **Generate JWT Secret:**
   You can generate a secure random string using Node.js:
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

4. **Create Uploads Directory:**
   ```bash
   mkdir uploads
   ```

5. **Verify MongoDB Connection:**
   Make sure MongoDB is running and accessible. Test connection:
   ```bash
   mongosh  # or mongo
   show dbs
   ```

### Frontend Setup (client/)

1. **Install Dependencies:**
   ```bash
   cd client
   npm install
   ```

2. **Environment Configuration:**
   Create a `.env` file in the client directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

3. **Verify Configuration:**
   Check that `vite.config.js` proxy settings match your backend URL.

## Database Setup

### Option 1: Local MongoDB

1. **Install MongoDB:**
   - Download from https://www.mongodb.com/try/download/community
   - Follow installation instructions for your OS

2. **Start MongoDB:**
   ```bash
   # Windows (run as service or):
   mongod

   # Mac (with Homebrew):
   brew services start mongodb-community

   # Linux:
   sudo systemctl start mongod
   ```

3. **Verify Connection:**
   ```bash
   mongosh
   > show dbs
   ```

### Option 2: MongoDB Atlas (Cloud)

1. **Create Account:**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for a free account

2. **Create Cluster:**
   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select a cloud provider and region
   - Click "Create Cluster"

3. **Configure Access:**
   - **Database Access:** Create a database user with password
   - **Network Access:** Add your IP address (or 0.0.0.0/0 for development)

4. **Get Connection String:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Update `MONGODB_URI` in your `.env` file

### Initialize Database (Optional)

The database will be created automatically when you start the server. However, if you want to create sample data:

1. Create an admin user:
   ```bash
   # Use the register endpoint or MongoDB shell
   ```

2. The database schema will be created automatically by Mongoose

## Running the Application

### Development Mode

**Start Backend:**
```bash
cd server
npm run dev
```
Server will start on http://localhost:5000

**Start Frontend:**
```bash
cd client
npm run dev
```
Frontend will start on http://localhost:5173

### Production Mode

**Build Frontend:**
```bash
cd client
npm run build
```

**Start Backend:**
```bash
cd server
npm start
```

## Testing the Setup

### 1. Backend Health Check
```bash
curl http://localhost:5000/api/health
```
Expected response: `{"status":"OK","timestamp":"..."}`

### 2. Frontend Access
- Open browser: http://localhost:5173
- You should see the homepage

### 3. Registration Test
- Click "Register"
- Create a test account (job seeker or recruiter)
- Verify successful registration and redirect to dashboard

### 4. Login Test
- Logout if logged in
- Click "Login"
- Use your test credentials
- Verify successful login

### 5. API Endpoints Test
You can use Postman or curl to test API endpoints:

```bash
# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User",
    "role": "jobseeker"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

## Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
- Ensure MongoDB is running: `mongod`
- Check if MongoDB is listening on the correct port
- Verify MONGODB_URI in .env file

#### 2. Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
- Change PORT in server/.env
- Or kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F

  # Mac/Linux
  lsof -ti:5000 | xargs kill -9
  ```

#### 3. Module Not Found Error
```
Error: Cannot find module 'express'
```
**Solution:**
```bash
cd server  # or client
rm -rf node_modules package-lock.json
npm install
```

#### 4. CORS Error
```
Access to XMLHttpRequest at 'http://localhost:5000/api/...' from origin 'http://localhost:5173' has been blocked by CORS policy
```
**Solution:**
- Verify CLIENT_URL in server/.env matches your frontend URL
- Check CORS configuration in server/server.js

#### 5. JWT Token Error
```
Error: Invalid or expired token
```
**Solution:**
- Clear localStorage in browser
- Re-login
- Verify JWT_SECRET is set in server/.env

#### 6. File Upload Error
```
Error: ENOENT: no such file or directory, open 'uploads/...'
```
**Solution:**
```bash
cd server
mkdir uploads
```

### Development Tips

1. **Clear Database (if needed):**
   ```bash
   mongosh
   > use jobportal
   > db.dropDatabase()
   ```

2. **View Logs:**
   - Backend logs appear in the terminal where you ran `npm run dev`
   - Frontend logs appear in browser console (F12)

3. **Hot Reload:**
   - Both frontend and backend support hot reload
   - Save your files and changes will auto-apply

4. **Database GUI:**
   - MongoDB Compass: https://www.mongodb.com/products/compass
   - Studio 3T: https://studio3t.com/

### Additional Resources

- **MongoDB Documentation:** https://docs.mongodb.com/
- **Express.js Documentation:** https://expressjs.com/
- **React Documentation:** https://react.dev/
- **Vite Documentation:** https://vitejs.dev/
- **Tailwind CSS Documentation:** https://tailwindcss.com/docs

## Next Steps

Once your application is running:

1. **Create Test Data:**
   - Register as a recruiter
   - Post some test jobs
   - Register as a job seeker
   - Apply to jobs

2. **Explore Features:**
   - Try the search functionality
   - Test file uploads (resume)
   - Check real-time notifications
   - Explore the analytics dashboard

3. **Customize:**
   - Update branding (logo, colors)
   - Modify email templates
   - Add custom job categories
   - Extend functionality

## Support

If you encounter issues:
1. Check the troubleshooting section
2. Review server and browser console logs
3. Verify all environment variables are set correctly
4. Ensure all dependencies are installed
5. Check that MongoDB is running

## Production Deployment

For production deployment instructions, see [README.md](README.md#deployment).

---

**Happy Coding!**
