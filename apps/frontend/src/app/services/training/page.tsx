'use client';

import Link from 'next/link';
import { BookOpen, Code, Shield, TrendingUp, Users, Award, Clock, CheckCircle, Lock, Database, Search } from 'lucide-react';

export default function TrainingPage() {
  const courses = [
    {
      icon: Code,
      title: 'Blockchain & Smart Contract Fundamentals',
      duration: '3 days',
      level: 'Beginner to Intermediate',
      description: 'Comprehensive introduction to blockchain technology, cryptocurrencies, and smart contract development',
      topics: [
        'Blockchain basics and consensus mechanisms',
        'Ethereum and Polygon architecture',
        'Solidity programming fundamentals',
        'Smart contract security best practices',
        'DApp development basics',
        'Hands-on smart contract deployment'
      ],
      audience: 'Developers, Tech Leads, Product Managers'
    },
    {
      icon: Shield,
      title: 'Cybersecurity for Enterprises',
      duration: '5 days',
      level: 'Intermediate to Advanced',
      description: 'Enterprise-grade cybersecurity training covering threat detection, incident response, and security architecture',
      topics: [
        'Security frameworks (ISO 27001, NIST)',
        'Network security and firewalls',
        'Application security (OWASP Top 10)',
        'Incident response procedures',
        'Security monitoring and SIEM',
        'Compliance and risk management'
      ],
      audience: 'IT Managers, Security Officers, System Administrators'
    },
    {
      icon: Users,
      title: 'Ethical Hacking Basics',
      duration: '4 days',
      level: 'Beginner to Intermediate',
      description: 'Learn ethical hacking techniques to identify and fix security vulnerabilities',
      topics: [
        'Reconnaissance and information gathering',
        'Vulnerability scanning and assessment',
        'Web application penetration testing',
        'Network penetration testing',
        'Social engineering techniques',
        'Report writing and remediation'
      ],
      audience: 'Security Analysts, Developers, IT Professionals'
    },
    {
      icon: TrendingUp,
      title: 'Digital Transformation Strategies',
      duration: '2 days',
      level: 'Executive Level',
      description: 'Strategic approach to digital transformation for business leaders and decision-makers',
      topics: [
        'Digital transformation frameworks',
        'Cloud adoption strategies',
        'Data-driven decision making',
        'Emerging technologies (AI, Blockchain, IoT)',
        'Change management',
        'ROI measurement and KPIs'
      ],
      audience: 'C-Level Executives, Business Leaders, Managers'
    },
    {
      icon: Lock,
      title: 'Data Security Fundamentals',
      duration: '3 days',
      level: 'Beginner to Intermediate',
      description: 'Comprehensive training on protecting sensitive data from unauthorized access, breaches, and cyber threats',
      topics: [
        'Data security principles and best practices',
        'Encryption techniques (symmetric & asymmetric)',
        'Access control and authentication mechanisms',
        'Secure data storage and transmission',
        'Data loss prevention (DLP) strategies',
        'Security incident response for data breaches'
      ],
      audience: 'IT Professionals, Data Analysts, Security Officers'
    },
    {
      icon: Database,
      title: 'Data Protection & Privacy Compliance',
      duration: '4 days',
      level: 'Intermediate to Advanced',
      description: 'Master data protection regulations, privacy laws, and compliance frameworks including GDPR, PDPA, and local regulations',
      topics: [
        'GDPR, PDPA, and Kenya Data Protection Act',
        'Privacy by design and default principles',
        'Data subject rights and consent management',
        'Data protection impact assessments (DPIA)',
        'Cross-border data transfer regulations',
        'Privacy policy development and implementation'
      ],
      audience: 'Compliance Officers, Legal Teams, Data Protection Officers, IT Managers'
    },
    {
      icon: Search,
      title: 'Digital Forensics & Incident Investigation',
      duration: '5 days',
      level: 'Intermediate to Advanced',
      description: 'Learn digital forensics techniques to investigate cyber incidents, collect evidence, and support legal proceedings',
      topics: [
        'Digital forensics fundamentals and methodology',
        'Evidence collection and chain of custody',
        'Disk and memory forensics analysis',
        'Network forensics and log analysis',
        'Mobile device and cloud forensics',
        'Forensic reporting and expert testimony'
      ],
      audience: 'Security Analysts, Incident Responders, Law Enforcement, Legal Professionals'
    }
  ];

  const benefits = [
    {
      icon: Award,
      title: 'Industry Certifications',
      description: 'Receive recognized certificates upon course completion'
    },
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from certified professionals with real-world experience'
    },
    {
      icon: BookOpen,
      title: 'Hands-on Labs',
      description: 'Practical exercises and real-world scenarios'
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'On-site, online, or hybrid training options'
    }
  ];

  const deliveryModes = [
    {
      title: 'On-site Training',
      description: 'We come to your location',
      features: [
        'Customized to your needs',
        'Team building opportunity',
        'Minimal disruption',
        'Hands-on equipment provided'
      ]
    },
    {
      title: 'Online Training',
      description: 'Live virtual instructor-led sessions',
      features: [
        'Join from anywhere',
        'Interactive sessions',
        'Recorded for review',
        'Digital course materials'
      ]
    },
    {
      title: 'Hybrid Training',
      description: 'Combination of on-site and online',
      features: [
        'Best of both worlds',
        'Flexible attendance',
        'Extended learning period',
        'Ongoing support'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-green-500 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Professional Development
            </div>
            <h1 className="text-5xl font-bold mb-6">Corporate Training Programs</h1>
            <p className="text-xl text-green-100 mb-8">
              Expert-led training programs in blockchain, cybersecurity, and digital transformation. 
              Upskill your team with industry-relevant knowledge and practical skills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition"
              >
                Enroll Now
              </Link>
              <Link
                href="/pricing"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-green-600 transition"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Training Courses</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive programs designed for professionals at all levels
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-8">
            {courses.map((course, index) => {
              const Icon = course.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="md:flex">
                    <div className="md:w-1/3 bg-gradient-to-br from-green-500 to-green-700 p-8 text-white">
                      <div className="bg-white/20 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold mb-3">{course.title}</h3>
                      <div className="space-y-2 text-green-100">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4" />
                          <span>{course.level}</span>
                        </div>
                      </div>
                    </div>
                    <div className="md:w-2/3 p-8">
                      <p className="text-gray-600 mb-6">{course.description}</p>
                      <div className="mb-6">
                        <h4 className="font-bold text-lg mb-3">What You'll Learn:</h4>
                        <div className="grid md:grid-cols-2 gap-3">
                          {course.topics.map((topic, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-gray-700">{topic}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <span className="text-sm font-semibold text-gray-700">Target Audience: </span>
                        <span className="text-sm text-gray-600">{course.audience}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Training Benefits</h2>
            <p className="text-xl text-gray-600">
              Why choose CSC Labs for your corporate training needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Delivery Modes */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Flexible Delivery Options</h2>
            <p className="text-xl text-gray-600">
              Choose the training format that works best for your team
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {deliveryModes.map((mode, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold mb-2">{mode.title}</h3>
                <p className="text-gray-600 mb-6">{mode.description}</p>
                <ul className="space-y-3">
                  {mode.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Training */}
      <section className="py-20 bg-green-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Need Custom Training?</h2>
            <p className="text-xl text-green-100 mb-8">
              We can tailor our training programs to meet your organization's specific needs and objectives
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-2">Custom Curriculum</h3>
                <p className="text-green-100">Designed around your requirements</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-2">Flexible Duration</h3>
                <p className="text-green-100">From half-day to multi-week programs</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-2">Your Schedule</h3>
                <p className="text-green-100">We work around your availability</p>
              </div>
            </div>
            <Link
              href="/contact"
              className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition inline-block"
            >
              Discuss Custom Training
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Upskill Your Team?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Invest in your team's professional development with CSC Labs training programs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition"
            >
              Enroll Your Team
            </Link>
            <Link
              href="/resources"
              className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition"
            >
              Download Brochure
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

