'use client';

import Link from 'next/link';
import { Target, Eye, Award, Users, Shield } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Transparency',
      description: 'We believe in complete transparency in all our operations, especially in blockchain-based solutions.'
    },
    {
      icon: Shield,
      title: 'Security First',
      description: 'Security is at the core of everything we do, from code to infrastructure.'
    },
    {
      icon: Users,
      title: 'Client Success',
      description: 'Your success is our success. We partner with you to achieve your goals.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in every project, delivering world-class solutions.'
    }
  ];

  const team = [
    {
      name: 'Leadership Team',
      role: 'Experienced professionals in blockchain, cybersecurity, and enterprise technology',
      description: 'Our leadership brings decades of combined experience from top tech companies and startups.'
    },
    {
      name: 'Technical Team',
      role: 'Expert developers, security researchers, and blockchain engineers',
      description: 'Our technical team consists of certified professionals with deep expertise in their domains.'
    },
    {
      name: 'Training Team',
      role: 'Certified instructors and industry practitioners',
      description: 'Our trainers are active practitioners who bring real-world experience to the classroom.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <h1 className="text-5xl font-bold mb-6">About CSC Labs</h1>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-xl text-blue-100">
                Empowering organizations with cutting-edge technology solutions
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Reveal className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-8 h-8 text-blue-600" />
                <h2 className="text-3xl font-bold">Our Mission</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To innovate trust in the digital space.
              </p>
            </Reveal>

            <Reveal className="bg-white p-8 rounded-lg shadow-lg" delay={0.05}>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-8 h-8 text-blue-600" />
                <h2 className="text-3xl font-bold">Our Vision</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To become Africa's leading tech laboratory for transparency, security, and digital transformation.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Reveal>
              <h2 className="text-4xl font-bold mb-8 text-center">Our Story</h2>
            </Reveal>
            <Reveal className="prose prose-lg max-w-none text-gray-700">
              <p className="mb-6">
                Cyber Space Classics Laboratories (CSC Labs) was founded with a vision to bridge 
                the gap between cutting-edge technology and practical business applications. 
                We recognized that while blockchain technology promised transparency and security, 
                many organizations struggled to implement it effectively.
              </p>
              <p className="mb-6">
                Our flagship product, <strong>Mwananchi DAO</strong>, was born from the need for 
                transparent fundraising in Kenya and across Africa. We saw how traditional fundraising 
                lacked accountability, and we built a blockchain-based solution that brings complete 
                transparency to every donation.
              </p>
              <p className="mb-6">
                As we grew, we expanded our services to include comprehensive cybersecurity solutions 
                and corporate training programs. Today, we serve clients across multiple sectors, 
                helping them navigate the complex landscape of modern technology.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Reveal>
            <h2 className="text-4xl font-bold mb-12 text-center">Our Core Values</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow"
                >
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="text-4xl font-bold mb-4">Meet the Team</h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our diverse team of experts brings together decades of experience in blockchain,
                cybersecurity, and enterprise technology
              </p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {team.map((member, index) => (
              <Reveal
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="bg-blue-50 rounded-lg p-8 max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Join Our Team</h3>
            <p className="text-gray-700 mb-6">
              We're always looking for talented individuals passionate about blockchain,
              cybersecurity, and innovation. Check out our open positions.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              View Careers
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Our Partners */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="text-4xl font-bold mb-4">Our Partners</h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We collaborate with leading organizations to deliver world-class solutions
              </p>
            </Reveal>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Partner Categories */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Reveal className="bg-white p-6 rounded-lg shadow-lg text-center">
                <h3 className="text-xl font-bold mb-4">Technology Partners</h3>
                <div className="space-y-3">
                  <div className="bg-gray-50 p-4 rounded">
                    <p className="font-semibold">Polygon Network</p>
                    <p className="text-sm text-gray-600">Blockchain Infrastructure</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded">
                    <p className="font-semibold">IPFS</p>
                    <p className="text-sm text-gray-600">Decentralized Storage</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded">
                    <p className="font-semibold">MongoDB Atlas</p>
                    <p className="text-sm text-gray-600">Database Solutions</p>
                  </div>
                </div>
              </Reveal>

              <Reveal className="bg-white p-6 rounded-lg shadow-lg text-center">
                <h3 className="text-xl font-bold mb-4">Payment Partners</h3>
                <div className="space-y-3">
                  <div className="bg-gray-50 p-4 rounded">
                    <p className="font-semibold">M-Pesa</p>
                    <p className="text-sm text-gray-600">Mobile Money</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded">
                    <p className="font-semibold">Safaricom</p>
                    <p className="text-sm text-gray-600">Telecommunications</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded">
                    <p className="font-semibold">Crypto Gateways</p>
                    <p className="text-sm text-gray-600">Digital Payments</p>
                  </div>
                </div>
              </Reveal>

              <Reveal className="bg-white p-6 rounded-lg shadow-lg text-center">
                <h3 className="text-xl font-bold mb-4">Training Partners</h3>
                <div className="space-y-3">
                  <div className="bg-gray-50 p-4 rounded">
                    <p className="font-semibold">Universities</p>
                    <p className="text-sm text-gray-600">Academic Institutions</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded">
                    <p className="font-semibold">Industry Bodies</p>
                    <p className="text-sm text-gray-600">Professional Associations</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded">
                    <p className="font-semibold">Certification Providers</p>
                    <p className="text-sm text-gray-600">Accreditation Partners</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal className="bg-blue-600 text-white rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Become a Partner</h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Interested in partnering with CSC Labs? We're always open to strategic
                collaborations that create value for our clients.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Partner With Us
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Clients Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-blue-100">Campaigns Launched</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Security Audits</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">2000+</div>
              <div className="text-blue-100">Professionals Trained</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Us on Our Journey</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Partner with CSC Labs and experience the future of transparent, secure technology
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/register"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Get Started
            </Link>
            <Link
              href="/contact"
              className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

