'use client';

import { motion } from 'framer-motion';
import { Briefcase, Users, UserCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const dashboards = [
    {
      title: 'Employer Dashboard',
      description: 'Manage job postings, review applications, and hire talent',
      icon: Briefcase,
      href: '/dashboard/employer',
      color: 'from-blue-500 to-blue-600',
      features: ['Post Jobs', 'Review Applications', 'Schedule Interviews', 'Manage Candidates']
    },
    {
      title: 'Employee Dashboard',
      description: 'Access your profile, leave requests, and company documents',
      icon: Users,
      href: '/dashboard/employee',
      color: 'from-green-500 to-green-600',
      features: ['View Profile', 'Request Leave', 'Access Documents', 'Track Performance']
    },
    {
      title: 'Candidate Dashboard',
      description: 'Track your applications, find jobs, and manage your career',
      icon: UserCheck,
      href: '/dashboard/candidate',
      color: 'from-purple-500 to-purple-600',
      features: ['Track Applications', 'Browse Jobs', 'Get Recommendations', 'Update Resume']
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Dashboard
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select the dashboard that matches your role to access personalized features and tools
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dashboards.map((dashboard, index) => (
            <motion.div
              key={dashboard.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={dashboard.href}>
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer h-full">
                  <div className={`bg-gradient-to-r ${dashboard.color} p-8 text-white`}>
                    <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <dashboard.icon size={32} />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">{dashboard.title}</h2>
                    <p className="text-white/90 text-sm">{dashboard.description}</p>
                  </div>
                  
                  <div className="p-8">
                    <h3 className="font-semibold text-gray-900 mb-4">Key Features:</h3>
                    <ul className="space-y-3 mb-6">
                      {dashboard.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-gray-600">
                          <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700">
                      <span>Access Dashboard</span>
                      <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 bg-white rounded-2xl shadow-lg p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Help Choosing?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Not sure which dashboard is right for you? Contact our support team for assistance or explore all options to find the perfect fit.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
          >
            Contact Support
          </Link>
        </motion.div>
      </div>
    </div>
  );
}