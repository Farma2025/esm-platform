'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  Users, 
  TrendingUp, 
  Shield, 
  CheckCircle, 
  ArrowRight,
  Star,
  Code,
  Palette,
  Zap
} from 'lucide-react';

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
                <CheckCircle className="text-green-500" size={16} />
                <span className="text-sm text-gray-700">Trusted by 500+ Companies</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Elevate Your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">
                  Employment Management
                </span>
              </h1>

              <p className="text-lg text-gray-600 mb-8">
                Transform your vision into reality with innovative solutions designed to accelerate your success in the digital age of workforce management.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-8">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <CheckCircle className="text-green-500" size={20} />
                  <span>No Setup Fees</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <CheckCircle className="text-green-500" size={20} />
                  <span>24/7 Support</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <CheckCircle className="text-green-500" size={20} />
                  <span>Money-back Guarantee</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/jobs"
                  className="px-8 py-4 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all flex items-center space-x-2"
                >
                  <span>Get Started Free</span>
                  <ArrowRight size={20} />
                </Link>
                <button className="px-8 py-4 bg-white border-2 border-gray-200 rounded-lg font-semibold hover:border-primary-600 transition flex items-center space-x-2">
                  <span>Watch Demo</span>
                </button>
              </div>
            </motion.div>

            {/* Right Content - Image/Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary-600 to-purple-600 rounded-3xl p-8 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&auto=format&fit=crop"
                  alt="Team collaboration"
                  className="rounded-2xl w-full h-64 object-cover"
                />
                
                {/* Rating Card */}
                <div className="absolute top-4 right-4 bg-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm font-semibold">4.9/5 Rating</p>
                  <p className="text-xs text-gray-500">from 200+ reviews</p>
                </div>

                {/* Growth Card */}
                <div className="absolute bottom-4 left-4 bg-white p-4 rounded-xl shadow-lg">
                  <TrendingUp className="text-green-500 mb-2" size={24} />
                  <p className="text-sm text-gray-600">Growth Rate</p>
                  <p className="text-2xl font-bold text-gray-900">+127%</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
          >
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">500+</p>
              <p className="text-gray-600">Projects</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">98%</p>
              <p className="text-gray-600">Satisfaction</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">15Y</p>
              <p className="text-gray-600">Experience</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-primary-50 px-4 py-2 rounded-full mb-4">
              <span className="text-sm text-primary-600 font-semibold">Our Expertise</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Services We{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">
                Provide
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions tailored to transform your business and drive sustainable growth in the digital landscape
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-blue-50 rounded-2xl p-8 hover:shadow-xl transition"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Code className="text-primary-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Job Board Management</h3>
              <p className="text-gray-600 mb-6">
                Custom job posting solutions built with cutting-edge technologies tailored to your hiring needs.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-600">
                  <CheckCircle size={16} className="text-primary-600 mr-2" />
                  Post & Manage Jobs
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <CheckCircle size={16} className="text-primary-600 mr-2" />
                  Track Applications
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <CheckCircle size={16} className="text-primary-600 mr-2" />
                  Candidate Screening
                </li>
              </ul>
              <Link href="/jobs" className="text-primary-600 font-semibold flex items-center hover:gap-2 transition-all">
                Learn more <ArrowRight size={16} className="ml-1" />
              </Link>
            </motion.div>

            {/* Service 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-purple-50 rounded-2xl p-8 hover:shadow-xl transition"
            >
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Palette className="text-purple-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Employee Management</h3>
              <p className="text-gray-600 mb-6">
                Beautiful, intuitive management systems that engage employees and enhance organizational efficiency.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-600">
                  <CheckCircle size={16} className="text-purple-600 mr-2" />
                  Employee Profiles
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <CheckCircle size={16} className="text-purple-600 mr-2" />
                  Performance Tracking
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <CheckCircle size={16} className="text-purple-600 mr-2" />
                  Leave Management
                </li>
              </ul>
              <Link href="/dashboard/employee" className="text-purple-600 font-semibold flex items-center hover:gap-2 transition-all">
                Learn more <ArrowRight size={16} className="ml-1" />
              </Link>
            </motion.div>

            {/* Service 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-pink-50 rounded-2xl p-8 hover:shadow-xl transition"
            >
              <div className="w-16 h-16 bg-pink-100 rounded-xl flex items-center justify-center mb-6">
                <Zap className="text-pink-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Recruitment Analytics</h3>
              <p className="text-gray-600 mb-6">
                Data-driven strategies to amplify your hiring efficiency and drive measurable business results.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-600">
                  <CheckCircle size={16} className="text-pink-600 mr-2" />
                  Hiring Insights
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <CheckCircle size={16} className="text-pink-600 mr-2" />
                  Performance Reports
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <CheckCircle size={16} className="text-pink-600 mr-2" />
                  ROI Tracking
                </li>
              </ul>
              <Link href="/dashboard/employer" className="text-pink-600 font-semibold flex items-center hover:gap-2 transition-all">
                Learn more <ArrowRight size={16} className="ml-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-3xl p-12 text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Don't see what you're looking for?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              We offer custom solutions tailored to your unique business needs
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:shadow-xl transition"
            >
              Request Custom Solution <ArrowRight size={20} className="ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}