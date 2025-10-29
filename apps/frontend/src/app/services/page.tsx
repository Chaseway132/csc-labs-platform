'use client';

import Link from 'next/link';
import { Shield, Users, Coins } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function ServicesPage() {
  const services = [
    {
      icon: Coins,
      title: 'Mwananchi DAO',
      description: 'Blockchain-based fundraising platform with complete transparency',
      features: [
        'Transparent fund tracking on Polygon blockchain',
        'Smart contract-based campaign management',
        'Real-time donation tracking',
        'IPFS-based document storage',
        'Multi-signature wallet support',
        'Automated fund distribution'
      ],
      link: '/services/dao',
      color: 'bg-blue-500'
    },
    {
      icon: Shield,
      title: 'Cybersecurity Services',
      description: 'Comprehensive security audits and vulnerability assessments',
      features: [
        'Vulnerability Assessment & Penetration Testing (VAPT)',
        'Web application security audits',
        'Network security assessments',
        'Cloud security reviews',
        'Compliance audits (ISO 27001, PCI-DSS)',
        'Security awareness training'
      ],
      link: '/services/cybersecurity',
      color: 'bg-red-500'
    },
    {
      icon: Users,
      title: 'Corporate Training',
      description: 'Professional development courses for modern enterprises',
      features: [
        'Blockchain fundamentals',
        'Cybersecurity best practices',
        'Smart contract development',
        'DevSecOps training',
        'Cloud security certification prep',
        'Custom corporate workshops'
      ],
      link: '/services/training',
      color: 'bg-green-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <h1 className="text-5xl font-bold mb-6">Our Services</h1>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-xl text-blue-100">
                Comprehensive solutions for transparency, security, and growth
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-1 gap-12 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal
                  key={index}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="p-8">
                    <div className="flex items-start gap-6">
                      <div className={`${service.color} p-4 rounded-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-3xl font-bold mb-3">{service.title}</h2>
                        <p className="text-gray-600 text-lg mb-6">
                          {service.description}
                        </p>
                        
                        <h3 className="font-semibold text-lg mb-3">Key Features:</h3>
                        <ul className="space-y-2 mb-6">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start">
                              <svg
                                className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                              <span className="text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <Link
                          href={service.link}
                          className={`inline-block ${service.color} text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity`}
                        >
                          Learn More →
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Choose a plan that fits your needs and start leveraging our services today
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/pricing"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              View Pricing
            </Link>
            <Link
              href="/contact"
              className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

