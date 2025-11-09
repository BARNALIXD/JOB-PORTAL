import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import useAuthStore from './store/authStore';
import socketService from './lib/socket';

// Layouts
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Public Pages
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';
import CompanyProfile from './pages/CompanyProfile';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Protected Pages
import Dashboard from './pages/dashboard/Dashboard';
import Profile from './pages/dashboard/Profile';
import MyApplications from './pages/dashboard/MyApplications';
import SavedJobs from './pages/dashboard/SavedJobs';
import PostJob from './pages/dashboard/PostJob';
import ManageJobs from './pages/dashboard/ManageJobs';
import Applicants from './pages/dashboard/Applicants';
import Analytics from './pages/dashboard/Analytics';
import VideoInterview from './pages/VideoInterview';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import NotFound from './pages/NotFound';

function App() {
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated() && user) {
      socketService.connect(user._id);

      // Subscribe to job alerts for job seekers
      if (user.role === 'jobseeker' && user.preferredJobTypes) {
        socketService.subscribeToJobAlerts({
          categories: user.preferredJobTypes,
          jobTypes: user.preferredJobTypes,
          locations: user.preferredLocations || []
        });
      }

      return () => {
        socketService.disconnect();
      };
    }
  }, [user, isAuthenticated]);

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />

      <Routes>
        {/* Public Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/company/:id" element={<CompanyProfile />} />
        </Route>

        {/* Auth Routes */}
        <Route
          path="/login"
          element={isAuthenticated() ? <Navigate to="/dashboard" /> : <Login />}
        />
        <Route
          path="/register"
          element={isAuthenticated() ? <Navigate to="/dashboard" /> : <Register />}
        />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="applications" element={<MyApplications />} />
          <Route path="saved" element={<SavedJobs />} />
          <Route path="post-job" element={<PostJob />} />
          <Route path="jobs" element={<ManageJobs />} />
          <Route path="applicants/:jobId" element={<Applicants />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>

        {/* Video Interview */}
        <Route
          path="/interview/:roomId"
          element={
            <ProtectedRoute>
              <VideoInterview />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
