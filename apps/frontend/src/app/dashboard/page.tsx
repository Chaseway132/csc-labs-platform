'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import Navbar from '@/components/Navbar';
import { FiTrendingUp, FiShield, FiUsers, FiArrowRight } from 'react-icons/fi';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, loadUser } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    loadUser();
  }, []);

  useEffect(() => {
    if (mounted && !isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, mounted, router]);

  if (!mounted || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const hasDAOSubscription = user.subscriptions?.some(
    (sub) => sub.serviceType === 'mwananchi_dao' && sub.status === 'active'
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user.firstName}!
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your services and subscriptions
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Services</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">
                  {user.subscriptions?.filter(s => s.status === 'active').length || 0}
                </p>
              </div>
              <div className="bg-primary-100 p-3 rounded-lg">
                <FiTrendingUp className="text-primary-600" size={24} />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Account Status</p>
                <p className="text-xl font-bold text-green-600 mt-1">Active</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <FiShield className="text-green-600" size={24} />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Member Since</p>
                <p className="text-lg font-bold text-gray-900 mt-1">
                  {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <FiUsers className="text-purple-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Services</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Mwananchi DAO */}
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="bg-primary-100 p-3 rounded-lg mr-4">
                  <FiTrendingUp className="text-primary-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Mwananchi DAO</h3>
                  <p className="text-sm text-gray-600">
                    {hasDAOSubscription ? 'Active' : 'Not Subscribed'}
                  </p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Blockchain fundraising platform with complete transparency
              </p>
              {hasDAOSubscription ? (
                <Link
                  href="/dao"
                  className="flex items-center justify-between text-primary-600 font-semibold hover:text-primary-700"
                >
                  Open Dashboard
                  <FiArrowRight />
                </Link>
              ) : (
                <Link
                  href="/pricing"
                  className="flex items-center justify-between text-primary-600 font-semibold hover:text-primary-700"
                >
                  Subscribe Now
                  <FiArrowRight />
                </Link>
              )}
            </div>

            {/* Cybersecurity */}
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="bg-green-100 p-3 rounded-lg mr-4">
                  <FiShield className="text-green-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Cybersecurity</h3>
                  <p className="text-sm text-gray-600">Available</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                VAPT and security audit services
              </p>
              <Link
                href="/services/cybersecurity"
                className="flex items-center justify-between text-primary-600 font-semibold hover:text-primary-700"
              >
                Request Service
                <FiArrowRight />
              </Link>
            </div>

            {/* Training */}
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="bg-purple-100 p-3 rounded-lg mr-4">
                  <FiUsers className="text-purple-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Training</h3>
                  <p className="text-sm text-gray-600">Available</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Corporate training programs
              </p>
              <Link
                href="/services/training"
                className="flex items-center justify-between text-primary-600 font-semibold hover:text-primary-700"
              >
                Browse Courses
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>

        {/* Active Subscriptions */}
        {user.subscriptions && user.subscriptions.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Active Subscriptions</h2>
            <div className="card">
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Service</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Plan</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Start Date</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {user.subscriptions.map((sub, index) => (
                      <tr key={index} className="border-b last:border-b-0">
                        <td className="py-3 px-4 capitalize">
                          {sub.serviceType.replace('_', ' ')}
                        </td>
                        <td className="py-3 px-4 capitalize">{sub.plan}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              sub.status === 'active'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {sub.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          {new Date(sub.startDate).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <button className="text-primary-600 hover:text-primary-700 font-semibold">
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

