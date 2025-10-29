'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { AnimatePresence, motion } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuthStore();

  // Helper function to check if a link is active
  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-primary-600">CSC Labs</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className={`transition font-medium ${
                isActive('/')
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/services"
                className={`flex items-center gap-1 transition font-medium py-2 ${
                  isActive('/services')
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-700 hover:text-primary-600'
                }`}
              >
                Services
                <FiChevronDown className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </Link>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    className="absolute top-full left-0 pt-2 pb-2"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                  >
                    <div className="w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2">
                    <Link
                      href="/services"
                      className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-primary-600 transition"
                    >
                      <div className="font-semibold">All Services</div>
                      <div className="text-xs text-gray-500">View complete offerings</div>
                    </Link>
                    <div className="border-t border-gray-100 my-1"></div>
                    <Link
                      href="/services/dao"
                      className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-primary-600 transition"
                    >
                      <div className="font-semibold">Mwananchi DAO</div>
                      <div className="text-xs text-gray-500">Blockchain fundraising platform</div>
                    </Link>
                    <Link
                      href="/services/cybersecurity"
                      className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-primary-600 transition"
                    >
                      <div className="font-semibold">Cybersecurity</div>
                      <div className="text-xs text-gray-500">VAPT & security audits</div>
                    </Link>
                    <Link
                      href="/services/training"
                      className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-primary-600 transition"
                    >
                      <div className="font-semibold">Corporate Training</div>
                      <div className="text-xs text-gray-500">Expert-led programs</div>
                    </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/pricing"
              className={`transition font-medium ${
                isActive('/pricing')
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              Pricing
            </Link>
            <Link
              href="/about"
              className={`transition font-medium ${
                isActive('/about')
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              About
            </Link>

            {/* Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <Link
                href="/resources"
                className={`flex items-center gap-1 transition font-medium py-2 ${
                  isActive('/resources')
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-700 hover:text-primary-600'
                }`}
              >
                Resources
                <FiChevronDown className={`transition-transform ${resourcesOpen ? 'rotate-180' : ''}`} />
              </Link>
              <AnimatePresence>
                {resourcesOpen && (
                  <motion.div
                    className="absolute top-full left-0 pt-2 pb-2"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                  >
                    <div className="w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2">
                    <Link
                      href="/resources"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary-600 transition"
                    >
                      All Resources
                    </Link>
                    <Link
                      href="/resources/blog"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary-600 transition"
                    >
                      Blog & Articles
                    </Link>
                    <Link
                      href="/resources/faqs"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary-600 transition"
                    >
                      FAQs
                    </Link>
                    <Link
                      href="/resources/whitepapers"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary-600 transition"
                    >
                      Whitepapers
                    </Link>
                    <Link
                      href="/resources/media"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary-600 transition"
                    >
                      Media Kit
                    </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/contact"
              className={`transition font-medium ${
                isActive('/contact')
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              Contact
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link
                  href="/dashboard"
                  className={`btn-primary ${
                    isActive('/dashboard') ? 'ring-2 ring-primary-600 ring-offset-2' : ''
                  }`}
                >
                  Dashboard
                </Link>
                <button onClick={logout} className="text-gray-700 hover:text-primary-600">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  href="/login"
                  className={`transition font-medium ${
                    isActive('/login')
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  Login
                </Link>
                <Link href="/register" className="btn-primary">
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary-600"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden bg-white border-t"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/"
              className={`block px-3 py-2 rounded font-medium ${
                isActive('/')
                  ? 'bg-primary-50 text-primary-600 border-l-4 border-primary-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            {/* Services Section */}
            <div className="px-3 py-2">
              <div className="font-semibold text-gray-900 mb-2">Services</div>
              <div className="pl-3 space-y-1">
                <Link
                  href="/services"
                  className="block py-2 text-sm text-gray-600 hover:text-primary-600"
                  onClick={() => setIsOpen(false)}
                >
                  All Services
                </Link>
                <Link
                  href="/services/dao"
                  className="block py-2 text-sm text-gray-600 hover:text-primary-600"
                  onClick={() => setIsOpen(false)}
                >
                  Mwananchi DAO
                </Link>
                <Link
                  href="/services/cybersecurity"
                  className="block py-2 text-sm text-gray-600 hover:text-primary-600"
                  onClick={() => setIsOpen(false)}
                >
                  Cybersecurity
                </Link>
                <Link
                  href="/services/training"
                  className="block py-2 text-sm text-gray-600 hover:text-primary-600"
                  onClick={() => setIsOpen(false)}
                >
                  Corporate Training
                </Link>
              </div>
            </div>

            <Link
              href="/pricing"
              className={`block px-3 py-2 rounded font-medium ${
                isActive('/pricing')
                  ? 'bg-primary-50 text-primary-600 border-l-4 border-primary-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/about"
              className={`block px-3 py-2 rounded font-medium ${
                isActive('/about')
                  ? 'bg-primary-50 text-primary-600 border-l-4 border-primary-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>

            {/* Resources Section */}
            <div className="px-3 py-2">
              <div className="font-semibold text-gray-900 mb-2">Resources</div>
              <div className="pl-3 space-y-1">
                <Link
                  href="/resources"
                  className="block py-2 text-sm text-gray-600 hover:text-primary-600"
                  onClick={() => setIsOpen(false)}
                >
                  All Resources
                </Link>
                <Link
                  href="/resources/blog"
                  className="block py-2 text-sm text-gray-600 hover:text-primary-600"
                  onClick={() => setIsOpen(false)}
                >
                  Blog & Articles
                </Link>
                <Link
                  href="/resources/faqs"
                  className="block py-2 text-sm text-gray-600 hover:text-primary-600"
                  onClick={() => setIsOpen(false)}
                >
                  FAQs
                </Link>
              </div>
            </div>

            <Link
              href="/contact"
              className={`block px-3 py-2 rounded font-medium ${
                isActive('/contact')
                  ? 'bg-primary-50 text-primary-600 border-l-4 border-primary-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className={`block px-3 py-2 rounded font-semibold ${
                    isActive('/dashboard')
                      ? 'bg-primary-50 text-primary-600 border-l-4 border-primary-600'
                      : 'text-primary-600 hover:bg-gray-100'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`block px-3 py-2 rounded font-medium ${
                    isActive('/login')
                      ? 'bg-primary-50 text-primary-600 border-l-4 border-primary-600'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className={`block px-3 py-2 rounded font-semibold ${
                    isActive('/register')
                      ? 'bg-primary-50 text-primary-600 border-l-4 border-primary-600'
                      : 'text-primary-600 hover:bg-gray-100'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  Get Started
                </Link>
              </>
            )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

