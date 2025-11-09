import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { FiSearch, FiMapPin, FiBriefcase, FiTrendingUp, FiUsers, FiAward } from 'react-icons/fi';
import { jobsAPI } from '../lib/api';

const Home = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [stats, setStats] = useState(null);
  const [featuredJobs, setFeaturedJobs] = useState([]);

  useEffect(() => {
    fetchStats();
    fetchFeaturedJobs();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await jobsAPI.getStats();
      setStats(response.stats);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const fetchFeaturedJobs = async () => {
    try {
      const response = await jobsAPI.getAll({ featured: true, limit: 6 });
      setFeaturedJobs(response.jobs || []);
    } catch (error) {
      console.error('Failed to fetch featured jobs:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.append('search', searchQuery);
    if (location) params.append('location', location);
    navigate(`/jobs?${params.toString()}`);
  };

  return (
    <>
      <Helmet>
        <title>JobPortal - Find Your Dream Job</title>
        <meta
          name="description"
          content="Discover thousands of job opportunities with all the information you need. Find your dream job today!"
        />
      </Helmet>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t('jobs.title')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Thousands of jobs in tech, finance, marketing, and more
            </p>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="max-w-4xl mx-auto">
              <div className="bg-white rounded-lg shadow-xl p-4 flex flex-col md:flex-row gap-4">
                <div className="flex-1 flex items-center border-b md:border-b-0 md:border-r border-gray-300 pb-4 md:pb-0 md:pr-4">
                  <FiSearch className="h-6 w-6 text-gray-400 mr-3" />
                  <input
                    type="text"
                    placeholder={t('jobs.searchPlaceholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 outline-none text-gray-900 text-lg"
                  />
                </div>
                <div className="flex-1 flex items-center pb-4 md:pb-0">
                  <FiMapPin className="h-6 w-6 text-gray-400 mr-3" />
                  <input
                    type="text"
                    placeholder={t('jobs.location')}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="flex-1 outline-none text-gray-900 text-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition"
                >
                  {t('common.search')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <FiBriefcase className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-gray-900 mb-2">
                {stats?.totalJobs?.toLocaleString() || '0'}
              </h3>
              <p className="text-gray-600">Active Jobs</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <FiUsers className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-gray-900 mb-2">
                {stats?.totalCompanies?.toLocaleString() || '0'}
              </h3>
              <p className="text-gray-600">Companies Hiring</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <FiTrendingUp className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-gray-900 mb-2">
                95%
              </h3>
              <p className="text-gray-600">Success Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Jobs */}
      {featuredJobs.length > 0 && (
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Featured Jobs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredJobs.map((job) => (
                <Link
                  key={job._id}
                  to={`/jobs/${job._id}`}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {job.title}
                      </h3>
                      <p className="text-gray-600">
                        {job.company?.company?.name || job.company?.firstName}
                      </p>
                    </div>
                    {job.urgent && (
                      <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                        Urgent
                      </span>
                    )}
                  </div>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <FiMapPin className="h-4 w-4 mr-2" />
                      {job.location?.city}, {job.location?.country}
                    </div>
                    <div className="flex items-center">
                      <FiBriefcase className="h-4 w-4 mr-2" />
                      {job.jobType}
                    </div>
                  </div>
                  {job.salary && (
                    <p className="text-primary-600 font-semibold">
                      ${job.salary.min?.toLocaleString()} - ${job.salary.max?.toLocaleString()}
                      {' / ' + job.salary.period}
                    </p>
                  )}
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                to="/jobs"
                className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition font-semibold"
              >
                View All Jobs
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* How It Works */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Create Account</h3>
              <p className="text-gray-600">
                Sign up and create your professional profile in minutes
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Search & Apply</h3>
              <p className="text-gray-600">
                Browse jobs and apply with one click using your profile
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Hired</h3>
              <p className="text-gray-600">
                Connect with employers and land your dream job
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your Dream Job?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Join thousands of professionals who found their perfect match
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition font-semibold text-lg"
          >
            Get Started - It's Free
          </Link>
        </div>
      </div>
    </>
  );
};

export default Home;
