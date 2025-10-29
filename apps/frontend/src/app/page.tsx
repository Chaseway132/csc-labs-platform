'use client';

import Link from 'next/link';
import { FiShield, FiTrendingUp, FiUsers, FiAward, FiClock, FiGlobe } from 'react-icons/fi';
import { motion } from 'framer-motion';
import CountUp from '@/components/CountUp';

export default function Home() {
  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              className="text-4xl md:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              Empowering Transparency Through Technology
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl mb-8 text-primary-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            >
              Blockchain solutions, cybersecurity services, and corporate training for the modern enterprise
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            >
              <Link href="/register" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition">
                Get Started Free
              </Link>
              <Link href="/services" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-600 transition">
                Explore Services
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              Comprehensive solutions for transparency, security, and growth
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          >
            {/* Mwananchi DAO */}
            <motion.div
              className="card hover:shadow-xl transition"
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="text-primary-600 mb-4">
                <FiTrendingUp size={48} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Mwananchi DAO</h3>
              <p className="text-gray-600 mb-6">
                Blockchain-powered fundraising platform with complete transparency. Track every donation in real-time on the Polygon network.
              </p>
              <Link href="/services/dao" className="text-primary-600 font-semibold hover:underline">
                Learn More →
              </Link>
            </motion.div>

            {/* Cybersecurity */}
            <motion.div
              className="card hover:shadow-xl transition"
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="text-primary-600 mb-4">
                <FiShield size={48} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Cybersecurity Services</h3>
              <p className="text-gray-600 mb-6">
                Professional VAPT (Vulnerability Assessment & Penetration Testing) and security audits to protect your digital assets.
              </p>
              <Link href="/services/cybersecurity" className="text-primary-600 font-semibold hover:underline">
                Learn More →
              </Link>
            </motion.div>

            {/* Training */}
            <motion.div
              className="card hover:shadow-xl transition"
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="text-primary-600 mb-4">
                <FiUsers size={48} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Corporate Training</h3>
              <p className="text-gray-600 mb-6">
                Expert-led training programs in blockchain technology, cybersecurity, and digital transformation.
              </p>
              <Link href="/services/training" className="text-primary-600 font-semibold hover:underline">
                Learn More →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Why Choose CSC Labs?</h2>
            <p className="section-subtitle">
              Trusted by organizations across Kenya and beyond
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            <motion.div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow" variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}>
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiGlobe className="text-blue-600" size={36} />
              </div>
              <h3 className="text-xl font-bold mb-3">Blockchain Expertise</h3>
              <p className="text-gray-600">
                Deep knowledge of smart contracts and Web3 tech
              </p>
            </motion.div>

            <motion.div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow" variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}>
              <div className="bg-red-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiShield className="text-red-600" size={36} />
              </div>
              <h3 className="text-xl font-bold mb-3">Security First</h3>
              <p className="text-gray-600">
                Industry-leading practices and certifications
              </p>
            </motion.div>

            <motion.div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow" variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}>
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiClock className="text-green-600" size={36} />
              </div>
              <h3 className="text-xl font-bold mb-3">Local Support</h3>
              <p className="text-gray-600">
                Based in Kenya with 24/7 customer service
              </p>
            </motion.div>

            <motion.div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow" variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}>
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiAward className="text-purple-600" size={36} />
              </div>
              <h3 className="text-xl font-bold mb-3">Proven Track Record</h3>
              <p className="text-gray-600">
                Delivered 100+ successful projects
              </p>
            </motion.div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            className="mt-16 grid md:grid-cols-4 gap-8 text-center"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
          >
            {[
              [500, '+', 'Organizations Served'],
              [1000, '+', 'Campaigns Launched'],
              [50, '+', 'Security Audits'],
              [2000, '+', 'Professionals Trained'],
            ].map(([end, suffix, label]) => (
              <motion.div key={label as string} className="p-6" variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}>
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  <CountUp end={end as number} suffix={suffix as string} />
                </div>
                <div className="text-gray-600">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            Ready to Transform Your Organization?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-primary-100"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.05 }}
          >
            Join hundreds of organizations using CSC Labs for transparency and security
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          >
            <Link
              href="/register"
              className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition inline-block"
            >
              Launch Your Project
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-600 transition inline-block"
            >
              Talk to Sales
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

