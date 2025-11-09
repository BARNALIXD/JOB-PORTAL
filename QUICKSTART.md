# JobPortal - Quick Start Guide

Get up and running in 5 minutes!

## Prerequisites
- Node.js installed (v16+)
- MongoDB installed and running

## Installation

### 1. Install Dependencies

```bash
# Backend
cd server
npm install

# Frontend (in a new terminal)
cd client
npm install
```

### 2. Setup Environment Files

**Server (.env):**
```bash
cd server
```
Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jobportal
JWT_SECRET=your-secret-key-change-this
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Client (.env):**
```bash
cd client
```
Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Create Upload Directory

```bash
cd server
mkdir uploads
```

### 4. Start MongoDB

```bash
# In a new terminal
mongod
```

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

## Access the Application

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000/api

## Test the Application

1. Visit http://localhost:5173
2. Click "Register"
3. Create an account (job seeker or recruiter)
4. Explore the dashboard!

## Default Ports

- Frontend: 5173
- Backend: 5000
- MongoDB: 27017

## Troubleshooting

**MongoDB not starting?**
- Windows: Run `mongod` in Command Prompt as Administrator
- Mac: `brew services start mongodb-community`
- Linux: `sudo systemctl start mongod`

**Port already in use?**
Change the PORT in your `.env` files

**Dependencies errors?**
```bash
rm -rf node_modules package-lock.json
npm install
```

For detailed setup instructions, see [SETUP_GUIDE.md](SETUP_GUIDE.md)

For full documentation, see [README.md](README.md)
