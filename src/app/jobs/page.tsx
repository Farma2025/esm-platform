'use client';

import { motion } from 'framer-motion';
import { Search, MapPin, Briefcase, Clock, DollarSign, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const jobs = [
  {
    id: 1,
    title: 'Senior Software Engineer',
    company: 'Tech Solutions Inc.',
    location: 'Remote',
    type: 'Full-time',
    salary: '$80,000 - $120,000',
    posted: '2 days ago',
    description: 'We are looking for an experienced software engineer to join our team.',
    tags: ['React', 'Node.js', 'TypeScript']
  },
  {
    id: 2,
    title: 'Product Manager',
    company: 'Innovation Labs',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$90,000 - $130,000',
    posted: '3 days ago',
    description: 'Lead product strategy and development for our flagship products.',
    tags: ['Product Strategy', 'Agile', 'Leadership']
  },
  {
    id: 3,
    title: 'UX/UI Designer',
    company: 'Creative Studio',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$70,000 - $100,000',
    posted: '5 days ago',
    description: 'Design beautiful and intuitive user experiences for web and mobile.',
    tags: ['Figma', 'User Research', 'Prototyping']
  },
  {
    id: 4,
    title: 'Marketing Manager',
    company: 'Growth Marketing Co.',
    location: 'Remote',
    type: 'Full-time',
    salary: '$75,000 - $110,000',
    posted: '1 week ago',
    description: 'Drive marketing campaigns and brand awareness across multiple channels.',
    tags: ['Digital Marketing', 'SEO', 'Analytics']
  },
  {
    id: 5,
    title: 'Data Analyst',
    company: 'Data Insights Inc.',
    location: 'Chicago, IL',
    type: 'Full-time',
    salary: '$65,000 - $95,000',
    posted: '1 week ago',
    description: 'Analyze data and provide actionable insights to drive business decisions.',
    tags: ['SQL', 'Python', 'Tableau']
  },
  {
    id: 6,
    title: 'HR Specialist',
    company: 'People First HR',
    location: 'Boston, MA',
    type: 'Part-time',
    salary: '$50,000 - $70,000',
    posted: '2 weeks ago',
    description: 'Support recruitment, onboarding, and employee relations.',
    tags: ['Recruitment', 'HRIS', 'Employee Relations']
  }
];

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = locationFilter === '' || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    return matchesSearch && matchesLocation;
  });

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Dream Job</h1>
            <p className="text-lg opacity-90 mb-8">Discover opportunities that match your skills and aspirations</p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-xl shadow-xl p-4 flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex items-center border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-4">
                <Search className="text-gray-400 mr-2" size={20} />
                <input
                  type="text"
                  placeholder="Job title or company"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 outline-none text-gray-700"
                />
              </div>
              <div className="flex-1 flex items-center">
                <MapPin className="text-gray-400 mr-2" size={20} />
                <input
                  type="text"
                  placeholder="Location"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="flex-1 outline-none text-gray-700"
                />
              </div>
              <button className="px-8 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition">
                Search Jobs
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Jobs List */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {filteredJobs.length} Jobs Available
            </h2>
          </div>

          <div className="grid gap-6">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition p-6 border border-gray-100"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{job.title}</h3>
                        <p className="text-gray-600 font-medium">{job.company}</p>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4">{job.description}</p>

                    <div className="flex flex-wrap gap-4 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin size={16} className="mr-1 text-primary-600" />
                        {job.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Briefcase size={16} className="mr-1 text-primary-600" />
                        {job.type}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <DollarSign size={16} className="mr-1 text-primary-600" />
                        {job.salary}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock size={16} className="mr-1 text-primary-600" />
                        {job.posted}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 md:mt-0 md:ml-6">
                    <Link
                      href={`/application?job=${job.id}`}
                      className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition whitespace-nowrap"
                    >
                      Apply Now
                      <ArrowRight size={16} className="ml-2" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}