import { Link } from 'react-router-dom';
import { FiBriefcase, FiFacebook, FiTwitter, FiLinkedin, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <FiBriefcase className="h-8 w-8 text-primary-500" />
              <span className="text-2xl font-bold text-white">JobPortal</span>
            </div>
            <p className="text-sm">
              Connect talented professionals with amazing opportunities worldwide.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-primary-500 transition">
                <FiFacebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary-500 transition">
                <FiTwitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary-500 transition">
                <FiLinkedin className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary-500 transition">
                <FiInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* For Job Seekers */}
          <div>
            <h3 className="text-white font-semibold mb-4">For Job Seekers</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/jobs" className="hover:text-primary-500 transition">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-primary-500 transition">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-primary-500 transition">
                  My Applications
                </Link>
              </li>
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h3 className="text-white font-semibold mb-4">For Employers</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/register" className="hover:text-primary-500 transition">
                  Post a Job
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-primary-500 transition">
                  Manage Jobs
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-primary-500 transition">
                  Find Candidates
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} JobPortal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
