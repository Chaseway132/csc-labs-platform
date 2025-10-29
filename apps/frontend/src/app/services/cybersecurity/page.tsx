'use client';

import Link from 'next/link';
import { Shield, Search, Lock, AlertTriangle, FileCheck, Users, Server, Smartphone } from 'lucide-react';

export default function CybersecurityPage() {
  const services = [
    {
      icon: Search,
      title: 'Vulnerability Assessment & Penetration Testing (VAPT)',
      description: 'Comprehensive security testing to identify and exploit vulnerabilities before attackers do',
      features: [
        'Network penetration testing',
        'Application security assessment',
        'Social engineering tests',
        'Detailed remediation reports'
      ]
    },
    {
      icon: Smartphone,
      title: 'Web & Mobile App Security',
      description: 'In-depth security audits for web applications and mobile apps',
      features: [
        'OWASP Top 10 testing',
        'API security assessment',
        'Mobile app reverse engineering',
        'Secure code review'
      ]
    },
    {
      icon: Server,
      title: 'Network Hardening & Compliance',
      description: 'Strengthen your network infrastructure and meet compliance requirements',
      features: [
        'Firewall configuration review',
        'Network segmentation',
        'ISO 27001 compliance',
        'PCI-DSS assessments'
      ]
    },
    {
      icon: AlertTriangle,
      title: 'Incident Response & Forensics',
      description: 'Rapid response to security incidents with digital forensics capabilities',
      features: [
        '24/7 incident response',
        'Malware analysis',
        'Digital forensics',
        'Post-incident reporting'
      ]
    },
    {
      icon: Users,
      title: 'Security Awareness Training',
      description: 'Educate your team on cybersecurity best practices and threat awareness',
      features: [
        'Phishing simulation campaigns',
        'Security awareness workshops',
        'Custom training programs',
        'Compliance training'
      ]
    },
    {
      icon: FileCheck,
      title: 'Security Audits & Compliance',
      description: 'Comprehensive security audits to ensure regulatory compliance',
      features: [
        'Security policy review',
        'Compliance gap analysis',
        'Risk assessments',
        'Audit preparation'
      ]
    }
  ];

  const process = [
    {
      step: '1',
      title: 'Initial Consultation',
      description: 'We discuss your security needs, infrastructure, and compliance requirements'
    },
    {
      step: '2',
      title: 'Scope Definition',
      description: 'Define the scope of testing, systems to be assessed, and success criteria'
    },
    {
      step: '3',
      title: 'Security Assessment',
      description: 'Our experts conduct thorough testing using industry-standard methodologies'
    },
    {
      step: '4',
      title: 'Detailed Reporting',
      description: 'Receive comprehensive reports with findings, risk ratings, and recommendations'
    },
    {
      step: '5',
      title: 'Remediation Support',
      description: 'We help you fix vulnerabilities and implement security improvements'
    },
    {
      step: '6',
      title: 'Re-testing & Validation',
      description: 'Verify that vulnerabilities have been properly addressed'
    }
  ];

  const industries = [
    'Financial Services',
    'Healthcare',
    'E-commerce',
    'Government',
    'Education',
    'Technology',
    'Telecommunications',
    'Manufacturing'
  ];

  const certifications = [
    'CEH (Certified Ethical Hacker)',
    'OSCP (Offensive Security Certified Professional)',
    'CISSP (Certified Information Systems Security Professional)',
    'ISO 27001 Lead Auditor',
    'CompTIA Security+',
    'CISM (Certified Information Security Manager)'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-red-500 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Professional Security Services
            </div>
            <h1 className="text-5xl font-bold mb-6">Cybersecurity Services</h1>
            <p className="text-xl text-red-100 mb-8">
              Professional security testing, audits, and risk mitigation for businesses and institutions. 
              Protect your digital assets with industry-leading expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-50 transition"
              >
                Book Security Audit
              </Link>
              <Link
                href="/pricing"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-red-600 transition"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Security Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive security solutions tailored to your organization's needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Shield className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-xl text-gray-600">
              A systematic approach to identifying and mitigating security risks
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {process.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industries & Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Industries */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Industries We Serve</h2>
              <p className="text-gray-600 mb-6">
                We provide cybersecurity services across multiple sectors
              </p>
              <div className="grid grid-cols-2 gap-4">
                {industries.map((industry, index) => (
                  <div
                    key={index}
                    className="bg-white p-4 rounded-lg shadow flex items-center gap-2"
                  >
                    <Shield className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <span className="font-semibold">{industry}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Certifications</h2>
              <p className="text-gray-600 mb-6">
                Our team holds industry-recognized security certifications
              </p>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="bg-white p-4 rounded-lg shadow flex items-center gap-3"
                  >
                    <div className="bg-red-100 p-2 rounded">
                      <FileCheck className="w-5 h-5 text-red-600" />
                    </div>
                    <span className="font-semibold">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-red-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Why Choose CSC Labs?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Expert Team</h3>
                <p className="text-red-100">
                  Our security professionals have years of experience and hold industry-leading certifications
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Proven Methodology</h3>
                <p className="text-red-100">
                  We follow OWASP, NIST, and industry best practices for comprehensive assessments
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Detailed Reporting</h3>
                <p className="text-red-100">
                  Receive actionable reports with clear risk ratings and remediation guidance
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Local Expertise</h3>
                <p className="text-red-100">
                  Based in Kenya with understanding of local compliance and regulatory requirements
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Secure Your Organization Today</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Don't wait for a breach. Get a professional security assessment from CSC Labs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition"
            >
              Schedule Consultation
            </Link>
            <Link
              href="/resources/faqs"
              className="border-2 border-red-600 text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-50 transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

