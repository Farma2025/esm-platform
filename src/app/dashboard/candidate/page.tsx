'use client';

import { motion } from 'framer-motion';
import { 
  FileText, 
  Briefcase, 
  CheckCircle, 
  Clock,
  XCircle,
  Search,
  Bell,
  Calendar,
  MapPin,
  DollarSign,
  TrendingUp
} from 'lucide-react';
import Link from 'next/link';

export default function CandidateDashboard() {
  const stats = [
    { label: 'Applications', value: '8', icon: FileText, color: 'bg-blue-500' },
    { label: 'In Review', value: '3', icon: Clock, color: 'bg-yellow-500' },
    { label: 'Interviews', value: '2', icon: Calendar, color: 'bg-purple-500' },
    { label: 'Offers', value: '1', icon: CheckCircle, color: 'bg-green-500' }
  ];

  const applications = [
    { 
      id: 1, 
      company: 'Tech Corp', 
      position: 'Senior Software Engineer', 
      status: 'interview', 
      applied: '3 days ago',
      location: 'San Francisco, CA',
      salary: '$120k - $150k',
      logo: 'TC'
    },
    { 
      id: 2, 
      company: 'Digital Solutions', 
      position: 'Full Stack Developer', 
      status: 'reviewing', 
      applied: '5 days ago',
      location: 'Remote',
      salary: '$100k - $130k',
      logo: 'DS'
    },
    { 
      id: 3, 
      company: 'Innovation Labs', 
      position: 'Product Manager', 
      status: 'offer', 
      applied: '1 week ago',
      location: 'New York, NY',
      salary: '$130k - $160k',
      logo: 'IL'
    },
    { 
      id: 4, 
      company: 'Cloud Systems', 
      position: 'DevOps Engineer', 
      status: 'rejected', 
      applied: '2 weeks ago',
      location: 'Austin, TX',
      salary: '$110k - $140k',
      logo: 'CS'
    },
    { 
      id: 5, 
      company: 'Data Analytics Inc', 
      position: 'Data Scientist', 
      status: 'applied', 
      applied: '4 days ago',
      location: 'Boston, MA',
      salary: '$115k - $145k',
      logo: 'DA'
    }
  ];

  const recommendedJobs = [
    { id: 1, title: 'Senior React Developer', company: 'StartupXYZ', location: 'Remote', match: '95%' },
    { id: 2, title: 'Full Stack Engineer', company: 'TechVentures', location: 'Seattle, WA', match: '92%' },
    { id: 3, title: 'Frontend Lead', company: 'WebSolutions', location: 'Los Angeles, CA', match: '88%' }
  ];

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'applied':
        return { color: 'bg-blue-100 text-blue-800', icon: FileText, label: 'Applied' };
      case 'reviewing':
        return { color: 'bg-yellow-100 text-yellow-800', icon: Clock, label: 'Under Review' };
      case 'interview':
        return { color: 'bg-purple-100 text-purple-800', icon: Calendar, label: 'Interview Scheduled' };
      case 'offer':
        return { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Offer Received' };
      case 'rejected':
        return { color: 'bg-red-100 text-red-800', icon: XCircle, label: 'Not Selected' };
      default:
        return { color: 'bg-gray-100 text-gray-800', icon: FileText, label: status };
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-primary-600 font-bold text-2xl">
                JS
              </div>
              <div>
                <h1 className="text-3xl font-bold">Jane Smith</h1>
                <p className="text-white/80 mt-1">Software Engineer</p>
                <p className="text-sm text-white/70 mt-1">San Francisco, CA</p>
              </div>
            </div>
            <div className="mt-4 md:mt-0">
              <Link
                href="/jobs"
                className="inline-flex items-center px-6 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:shadow-lg transition"
              >
                <Search size={20} className="mr-2" />
                Browse Jobs
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="text-white" size={24} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-gray-600 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* My Applications */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100"
          >
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">My Applications</h2>
                <button className="text-primary-600 text-sm font-semibold hover:text-primary-700">
                  View All
                </button>
              </div>
            </div>
            <div className="divide-y divide-gray-100">
              {applications.map((app) => {
                const statusInfo = getStatusInfo(app.status);
                return (
                  <div key={app.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                          {app.logo}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{app.position}</h3>
                          <p className="text-sm text-gray-600">{app.company}</p>
                          <div className="flex items-center space-x-4 mt-2">
                            <span className="flex items-center text-xs text-gray-500">
                              <MapPin size={14} className="mr-1" />
                              {app.location}
                            </span>
                            <span className="flex items-center text-xs text-gray-500">
                              <DollarSign size={14} className="mr-1" />
                              {app.salary}
                            </span>
                          </div>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.color} flex items-center space-x-1`}>
                        <statusInfo.icon size={14} />
                        <span>{statusInfo.label}</span>
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Applied {app.applied}</span>
                      <button className="text-primary-600 text-sm font-semibold hover:text-primary-700">
                        View Details →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Recommended Jobs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900">Recommended Jobs</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {recommendedJobs.map((job) => (
                  <div key={job.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{job.title}</h3>
                      <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                        {job.match}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{job.company}</p>
                    <p className="text-xs text-gray-500 flex items-center">
                      <MapPin size={12} className="mr-1" />
                      {job.location}
                    </p>
                    <button className="mt-3 text-primary-600 text-sm font-semibold hover:text-primary-700">
                      View Job →
                    </button>
                  </div>
                ))}
              </div>
              <div className="p-6 border-t border-gray-100">
                <Link
                  href="/jobs"
                  className="block text-center px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition"
                >
                  Browse All Jobs
                </Link>
              </div>
            </div>

            {/* Profile Completion */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl shadow-sm border border-blue-100 p-6">
              <h3 className="font-bold text-gray-900 mb-3">Complete Your Profile</h3>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Profile Strength</span>
                  <span className="font-semibold text-primary-600">75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-primary-600 to-purple-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center text-gray-600">
                  <CheckCircle size={16} className="text-green-500 mr-2" />
                  Add resume
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle size={16} className="text-green-500 mr-2" />
                  Add work experience
                </li>
                <li className="flex items-center text-gray-400">
                  <Clock size={16} className="mr-2" />
                  Add skills
                </li>
              </ul>
              <button className="mt-4 w-full px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-semibold hover:bg-primary-700 transition">
                Complete Profile
              </button>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 bg-gradient-to-r from-primary-600 to-purple-600 rounded-xl p-8 text-white"
        >
          <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition">
              <Search className="mb-2" size={24} />
              <p className="font-semibold">Find Jobs</p>
            </button>
            <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition">
              <FileText className="mb-2" size={24} />
              <p className="font-semibold">Update Resume</p>
            </button>
            <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition">
              <Bell className="mb-2" size={24} />
              <p className="font-semibold">Job Alerts</p>
            </button>
            <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition">
              <TrendingUp className="mb-2" size={24} />
              <p className="font-semibold">Career Tips</p>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}