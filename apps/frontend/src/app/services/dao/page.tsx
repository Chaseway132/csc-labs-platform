'use client';

import Link from 'next/link';
const DAO_URL = process.env.NEXT_PUBLIC_DAO_URL || 'https://chaseway132.github.io/mwanachi-charity-dao/';
import { Check, Coins, Shield, Users, TrendingUp, FileText, Vote, Bell } from 'lucide-react';

export default function MwananchiDAOPage() {
  const features = [
    {
      icon: Shield,
      title: 'Real-time Transparency',
      description: 'Every donation is tracked on the Polygon blockchain with complete visibility'
    },
    {
      icon: Vote,
      title: 'DAO Governance',
      description: 'Proposal creation, voting, and democratic fund release mechanisms'
    },
    {
      icon: FileText,
      title: 'IPFS Storage',
      description: 'Decentralized document storage for campaign materials and receipts'
    },
    {
      icon: Bell,
      title: 'Real-time Notifications',
      description: 'SMS and email alerts for donations and campaign updates'
    },
    {
      icon: Users,
      title: 'Multi-signature Support',
      description: 'Secure fund management with multiple approval requirements'
    },
    {
      icon: TrendingUp,
      title: 'Analytics Dashboard',
      description: 'Comprehensive insights into campaign performance and donor behavior'
    }
  ];

  const useCases = [
    {
      title: 'NGOs & Nonprofits',
      description: 'Run transparent fundraising campaigns with full donor visibility',
      examples: ['Medical fundraisers', 'Education drives', 'Community projects']
    },
    {
      title: 'Community Groups',
      description: 'Organize local fundraising with built-in accountability',
      examples: ['Harambees', 'Church projects', 'School initiatives']
    },
    {
      title: 'Institutions',
      description: 'Large-scale campaigns with enterprise-grade features',
      examples: ['University endowments', 'Hospital equipment', 'Infrastructure projects']
    },
    {
      title: 'Events',
      description: 'One-time fundraising for weddings, funerals, and celebrations',
      examples: ['Wedding contributions', 'Medical emergencies', 'Memorial funds']
    }
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'Create Campaign',
      description: 'Set up your fundraising campaign with goals, description, and beneficiary details'
    },
    {
      step: '2',
      title: 'Share Link',
      description: 'Share your unique campaign link via SMS, email, or social media'
    },
    {
      step: '3',
      title: 'Receive Donations',
      description: 'Contributors donate via M-Pesa or crypto, tracked on blockchain'
    },
    {
      step: '4',
      title: 'Track Progress',
      description: 'Monitor donations in real-time with complete transparency'
    },
    {
      step: '5',
      title: 'Release Funds',
      description: 'Funds released to beneficiary after DAO approval or milestone completion'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-blue-500 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Blockchain-Powered Fundraising
            </div>
            <h1 className="text-5xl font-bold mb-6">Mwananchi DAO</h1>
            <p className="text-xl text-blue-100 mb-8">
              A blockchain-based fundraising SaaS platform that ensures transparent donation 
              tracking and DAO-driven governance on the Polygon network
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition"
              >
                Start a Fundraiser
              </Link>
              <Link
                href={DAO_URL}
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition"
                target="_blank"
              >
                Open DAO Portal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Platform Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to run transparent, accountable fundraising campaigns
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">
              Launch your fundraising campaign in 5 simple steps
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {howItWorks.map((item, index) => (
              <div key={index} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                    {item.step}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-lg">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Who Uses Mwananchi DAO?</h2>
            <p className="text-xl text-gray-600">
              Suitable for organizations, communities, and individuals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {useCases.map((useCase, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold mb-3">{useCase.title}</h3>
                <p className="text-gray-600 mb-4">{useCase.description}</p>
                <div className="space-y-2">
                  {useCase.examples.map((example, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{example}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Access Info */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Access Mwananchi DAO</h2>
            <p className="text-xl text-blue-100 mb-8">
              Available via dedicated portal with subscription-based and one-time event packages
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8">
              <div className="text-lg mb-2">Platform URL:</div>
              <a 
                href="https://dao.csclabs.co.ke" 
                className="text-2xl font-bold hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                dao.csclabs.co.ke
              </a>
            </div>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Monthly Subscriptions</h3>
                <p className="text-blue-100 mb-4">
                  For organizations running ongoing campaigns
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5" />
                    <span>Multiple campaigns</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5" />
                    <span>Advanced analytics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5" />
                    <span>Custom branding</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">One-Time Packages</h3>
                <p className="text-blue-100 mb-4">
                  Perfect for single events and short-term campaigns
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5" />
                    <span>30-90 day duration</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5" />
                    <span>Up to 10,000+ contributors</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5" />
                    <span>Starting from KES 1,000</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Launch Your Campaign?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join hundreds of organizations using Mwananchi DAO for transparent fundraising
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition"
            >
              Get Started Free
            </Link>
            <Link
              href="/contact"
              className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

