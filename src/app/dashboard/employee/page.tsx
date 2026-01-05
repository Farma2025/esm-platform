'use client';

import { motion } from 'framer-motion';
import { 
  User, 
  Calendar, 
  FileText, 
  Award,
  Clock,
  TrendingUp,
  Mail,
  Phone,
  MapPin,
  Briefcase
} from 'lucide-react';

export default function EmployeeDashboard() {
  const stats = [
    { label: 'Days Present', value: '22', icon: Calendar, color: 'bg-green-500' },
    { label: 'Leave Balance', value: '12', icon: Clock, color: 'bg-blue-500' },
    { label: 'Performance', value: '4.5/5', icon: TrendingUp, color: 'bg-purple-500' },
    { label: 'Projects', value: '8', icon: Briefcase, color: 'bg-orange-500' }
  ];

  const leaveRequests = [
    { id: 1, type: 'Vacation', dates: 'Jan 15-20, 2026', status: 'approved', days: 6 },
    { id: 2, type: 'Sick Leave', dates: 'Jan 8, 2026', status: 'approved', days: 1 },
    { id: 3, type: 'Personal', dates: 'Jan 25, 2026', status: 'pending', days: 1 }
  ];

  const recentDocuments = [
    { id: 1, name: 'Employment Contract', date: 'Dec 1, 2025', type: 'PDF' },
    { id: 2, name: 'Payslip - December', date: 'Dec 31, 2025', type: 'PDF' },
    { id: 3, name: 'Tax Form W-2', date: 'Jan 1, 2026', type: 'PDF' },
    { id: 4, name: 'Performance Review', date: 'Dec 15, 2025', type: 'PDF' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-primary-600 font-bold text-2xl">
              JD
            </div>
            <div>
              <h1 className="text-3xl font-bold">Osman farah</h1>
              <p className="text-white/80 mt-1">Senior Software Engineer</p>
              <p className="text-sm text-white/70 mt-1">Employee ID: EMP-2024-001</p>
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
          {/* Personal Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Personal Information</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="text-gray-400 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-gray-900 font-medium">Osman.farah@company.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="text-gray-400 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="text-gray-900 font-medium">+90 (55) 27816077</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="text-gray-400 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="text-gray-900 font-medium">123 Main St, Ankara, A 10001</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Briefcase className="text-gray-400 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Department</p>
                  <p className="text-gray-900 font-medium">Engineering</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Calendar className="text-gray-400 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Join Date</p>
                  <p className="text-gray-900 font-medium">January 15, 2025</p>
                </div>
              </div>
            </div>
            <button className="mt-6 w-full px-4 py-2 border-2 border-primary-600 text-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition">
              Edit Profile
            </button>
          </motion.div>

          {/* Leave Requests & Documents */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Leave Requests */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Leave Requests</h2>
                  <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-semibold hover:bg-primary-700 transition">
                    Request Leave
                  </button>
                </div>
              </div>
              <div className="divide-y divide-gray-100">
                {leaveRequests.map((leave) => (
                  <div key={leave.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">{leave.type}</h3>
                        <p className="text-sm text-gray-600 mt-1">{leave.dates}</p>
                        <p className="text-xs text-gray-500 mt-1">{leave.days} day{leave.days > 1 ? 's' : ''}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(leave.status)}`}>
                        {leave.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Documents */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900">Recent Documents</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {recentDocuments.map((doc) => (
                  <div key={doc.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                          <FileText className="text-red-600" size={20} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{doc.name}</h3>
                          <p className="text-xs text-gray-500">{doc.date}</p>
                        </div>
                      </div>
                      <button className="text-primary-600 text-sm font-semibold hover:text-primary-700">
                        Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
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
              <Calendar className="mb-2" size={24} />
              <p className="font-semibold">Request Leave</p>
            </button>
            <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition">
              <FileText className="mb-2" size={24} />
              <p className="font-semibold">View Payslips</p>
            </button>
            <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition">
              <Award className="mb-2" size={24} />
              <p className="font-semibold">My Performance</p>
            </button>
            <button className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition">
              <User className="mb-2" size={24} />
              <p className="font-semibold">Update Profile</p>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}