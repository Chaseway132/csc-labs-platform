'use client';

import Link from 'next/link';
import { BookOpen, FileText, HelpCircle, Image, Download, ExternalLink } from 'lucide-react';

export default function ResourcesPage() {
  const blogArticles = [
    {
      title: 'How Blockchain Can Make Fundraising Transparent',
      category: 'Blockchain',
      date: 'March 15, 2024',
      excerpt: 'Discover how blockchain technology is revolutionizing fundraising with unprecedented transparency and accountability.',
      link: '/resources/blog/blockchain-fundraising'
    },
    {
      title: 'Top 10 Cybersecurity Threats in 2024',
      category: 'Cybersecurity',
      date: 'March 10, 2024',
      excerpt: 'Stay ahead of emerging threats with our comprehensive guide to the most critical cybersecurity risks this year.',
      link: '/resources/blog/cybersecurity-threats-2024'
    },
    {
      title: 'Getting Started with Smart Contracts',
      category: 'Development',
      date: 'March 5, 2024',
      excerpt: 'A beginner-friendly guide to understanding and developing smart contracts on the Polygon network.',
      link: '/resources/blog/smart-contracts-guide'
    },
    {
      title: 'DAO Governance: Best Practices',
      category: 'Blockchain',
      date: 'February 28, 2024',
      excerpt: 'Learn how to implement effective governance mechanisms in your decentralized autonomous organization.',
      link: '/resources/blog/dao-governance'
    }
  ];

  const faqs = [
    {
      question: 'What is Mwananchi DAO?',
      answer: 'Mwananchi DAO is a blockchain-based fundraising platform that ensures transparent donation tracking and democratic fund management through DAO governance on the Polygon network.'
    },
    {
      question: 'How secure is the platform?',
      answer: 'We employ industry-leading security practices including smart contract audits, penetration testing, and continuous security monitoring. All funds are secured on the blockchain with multi-signature requirements.'
    },
    {
      question: 'What payment methods are supported?',
      answer: 'We support M-Pesa for mobile money payments, bank transfers, and cryptocurrency payments (USDC, MATIC) on the Polygon network.'
    },
    {
      question: 'Can I customize the branding?',
      answer: 'Yes! Our Professional and Enterprise plans include custom branding options. You can add your logo, colors, and brand identity to your campaigns.'
    },
    {
      question: 'How does DAO governance work?',
      answer: 'DAO governance allows stakeholders to create proposals, vote on decisions, and manage fund releases democratically. Each contributor gets voting rights proportional to their contribution.'
    },
    {
      question: 'What kind of support do you offer?',
      answer: 'We offer email support for all plans, priority support for Growth and Professional plans, and 24/7 dedicated support for Enterprise customers.'
    }
  ];

  const whitepapers = [
    {
      title: 'Mwananchi DAO Technical Whitepaper',
      description: 'Comprehensive technical documentation of our blockchain fundraising platform architecture',
      pages: '24 pages',
      format: 'PDF'
    },
    {
      title: 'Blockchain Transparency in Fundraising',
      description: 'Research paper on the impact of blockchain technology on fundraising transparency',
      pages: '16 pages',
      format: 'PDF'
    },
    {
      title: 'Cybersecurity Best Practices Guide',
      description: 'Enterprise guide to implementing robust cybersecurity measures',
      pages: '32 pages',
      format: 'PDF'
    }
  ];

  const caseStudies = [
    {
      title: 'NGO Raises KES 5M with 100% Transparency',
      organization: 'Healthcare NGO',
      description: 'How a healthcare NGO used Mwananchi DAO to raise funds for medical equipment with complete donor visibility'
    },
    {
      title: 'University Secures Infrastructure with VAPT',
      organization: 'Major University',
      description: 'Security audit case study showing how we helped a university identify and fix critical vulnerabilities'
    },
    {
      title: 'Corporate Training Transforms Tech Team',
      organization: 'Fintech Company',
      description: 'How our blockchain training program upskilled an entire development team in 3 months'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Resources</h1>
            <p className="text-xl text-purple-100">
              Explore our library of articles, guides, whitepapers, and case studies
            </p>
          </div>
        </div>
      </section>

      {/* Blog & Articles */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4">Blog & Articles</h2>
              <p className="text-xl text-gray-600">Latest insights and updates from CSC Labs</p>
            </div>
            <Link
              href="/resources/blog"
              className="text-purple-600 font-semibold hover:text-purple-700 flex items-center gap-2"
            >
              View All <ExternalLink className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {blogArticles.map((article, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-semibold">
                      {article.category}
                    </span>
                    <span className="text-sm text-gray-500">{article.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{article.title}</h3>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <Link
                    href={article.link}
                    className="text-purple-600 font-semibold hover:text-purple-700 flex items-center gap-2"
                  >
                    Read More <ExternalLink className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Find answers to common questions</p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="bg-purple-100 w-10 h-10 rounded-full flex items-center justify-center">
                      <HelpCircle className="w-5 h-5 text-purple-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{faq.question}</h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/resources/faqs"
              className="inline-block bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
            >
              View All FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* Whitepapers & Case Studies */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Whitepapers & Case Studies</h2>
            <p className="text-xl text-gray-600">In-depth research and real-world success stories</p>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Whitepapers */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6">Whitepapers</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {whitepapers.map((paper, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <FileText className="w-6 h-6 text-purple-600" />
                    </div>
                    <h4 className="text-xl font-bold mb-2">{paper.title}</h4>
                    <p className="text-gray-600 mb-4 text-sm">{paper.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <span>{paper.pages}</span>
                      <span>{paper.format}</span>
                    </div>
                    <button className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Case Studies */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Case Studies</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {caseStudies.map((study, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <BookOpen className="w-6 h-6 text-green-600" />
                    </div>
                    <h4 className="text-xl font-bold mb-2">{study.title}</h4>
                    <p className="text-purple-600 font-semibold text-sm mb-3">{study.organization}</p>
                    <p className="text-gray-600 mb-4 text-sm">{study.description}</p>
                    <Link
                      href="#"
                      className="text-purple-600 font-semibold hover:text-purple-700 flex items-center gap-2"
                    >
                      Read Case Study <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media & Press Kit */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Media & Press Kit</h2>
            <p className="text-xl text-gray-600">Resources for media and press</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-lg shadow-lg">
                <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Image className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Brand Assets</h3>
                <p className="text-gray-600 mb-6">
                  Download our logos, brand guidelines, and visual assets
                </p>
                <button className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download Assets
                </button>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-lg shadow-lg">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Press Releases</h3>
                <p className="text-gray-600 mb-6">
                  Latest news and announcements from CSC Labs
                </p>
                <Link
                  href="/resources/media"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  View Press Releases
                </Link>
              </div>
            </div>

            <div className="mt-8 bg-gray-50 rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold mb-3">Media Inquiries</h3>
              <p className="text-gray-600 mb-6">
                For press inquiries, interviews, or media partnerships, please contact our media team
              </p>
              <Link
                href="/contact"
                className="inline-block bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
              >
                Contact Media Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Can't Find What You're Looking For?</h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Our team is here to help. Reach out with any questions or resource requests.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-purple-50 transition"
            >
              Contact Support
            </Link>
            <Link
              href="/resources"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-purple-600 transition"
            >
              View All Resources
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

