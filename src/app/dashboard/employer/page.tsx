'use client';

import { motion } from 'framer-motion';
import { 
  Briefcase, 
  Users, 
  FileText, 
  TrendingUp, 
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  Plus,
  Search
} from 'lucide-react';
import Link from 'next/link';

export default function EmployerDashboard() {
  const stats = [
    { label: 'Active Jobs', value: '12', icon: Briefcase, color: 'bg-blue-500', change: '+2 this week' },
    { label: 'Total Applicants', value: '156', icon: Users, color: 'bg-green-500', change: '+23 new' },
    { label: 'Interviews Scheduled', value: '8', icon: Calendar, color: 'bg-purple-500', change: '3 today' },
    { label: 'Hired This Month', value: '5', icon: CheckCircle, color: 'bg-orange-500', change: '+1 this week' }
  ];

  const recentApplications = [
    { id: 1, name: 'Ahmed Ali', position: 'Senior Software Engineer', status: 'pending', date: '2 hours ago', avatar: 'JS' },
    { id: 2, name: 'Sahra Moha', position: 'Product Manager', status: 'reviewing', date: '5 hours ago', avatar: 'SJ' },
    { id: 3, name: 'Sadik Osman', position: 'UX Designer', status: 'interview', date: '1 day ago', avatar: 'MB' },
    { id: 4, name: 'Samixa Bare', position: 'Marketing Manager', status: 'pending', date: '1 day ago', avatar: 'ED' },
    { id: 5, name: 'Osman Ali', position: 'Data Analyst', status: 'rejected', date: '2 days ago', avatar: 'DW' }
  ];

  const activeJobs = [
    { id: 1, title: 'Senior Software Engineer', applicants: 45, status: 'active', posted: '5 days ago' },
    { id: 2, title: 'Product Manager', applicants: 32, status: 'active', posted: '1 week ago' },
    { id: 3, title: 'UX/UI Designer', applicants: 28, status: 'active', posted: '2 weeks ago' },
    { id: 4, title: 'Marketing Manager', applicants: 18, status: 'active', posted: '3 days ago' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'reviewing': return 'bg-blue-100 text-blue-800';
      case 'interview': return 'bg-purple-100 text-purple-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'hired': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Employer Dashboard</h1>
              <p className="text-gray-600 mt-1">Manage your jobs and candidates</p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link
                href="/jobs"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
              >
                <Plus size={20} className="mr-2" />
                Post New Job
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
              <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
              <p className="text-xs text-green-600 font-medium">{stat.change}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Applications */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100"
          >
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Recent Applications</h2>
                <button className="text-primary-600 text-sm font-semibold hover:text-primary-700">
                  View All
                </button>
              </div>
            </div>
            <div className="divide-y divide-gray-100">
              {recentApplications.map((application) => (
                <div key={application.id} className="p-6 hover:bg-gray-50 transition">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {application.avatar}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{application.name}</h3>
                        <p className="text-sm text-gray-600">{application.position}</p>
                        <p className="text-xs text-gray-500 mt-1">{application.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                        {application.status}
                      </span>
                      <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                        Review
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Active Jobs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100"
          >
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Active Jobs</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {activeJobs.map((job) => (
                <div key={job.id} className="p-6 hover:bg-gray-50 transition">
                  <h3 className="font-semibold text-gray-900 mb-2">{job.title}</h3>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{job.applicants} applicants</span>
                    <span className="text-xs text-gray-500">{job.posted}</span>
                  </div>
                  <button className="mt-3 text-primary-600 text-sm font-semibold hover:text-primary-700">
                    View Details →
                  </button>
                </div>
              ))}
            </div>
            <div className="p-6 border-t border-gray-100">
              <Link
                href="/jobs"
                className="block text-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition"
              >
                View All Jobs
              </Link>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition">
              <FileText className="mb-2" size={24} />
              <p className="font-semibold">Create Job Post</p>
              <p className="text-sm opacity-80">Post a new job opening</p>
            </button>
            <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition">
              <Users className="mb-2" size={24} />
              <p className="font-semibold">Review Candidates</p>
              <p className="text-sm opacity-80">Screen applications</p>
            </button>
            <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition">
              <Calendar className="mb-2" size={24} />
              <p className="font-semibold">Schedule Interviews</p>
              <p className="text-sm opacity-80">Book interview slots</p>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}