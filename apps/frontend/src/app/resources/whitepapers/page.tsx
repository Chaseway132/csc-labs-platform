'use client';

import Link from 'next/link';
import { FileText, Download, Calendar, Eye } from 'lucide-react';

export default function WhitepapersPage() {
  const whitepapers = [
    {
      id: 1,
      title: 'Blockchain Transparency in African Governance',
      description: 'A comprehensive analysis of how blockchain technology can enhance transparency and accountability in public sector governance across Africa.',
      pages: 45,
      publishDate: 'March 2024',
      downloads: 1250,
      category: 'Blockchain',
      fileSize: '2.3 MB',
      topics: ['Governance', 'Transparency', 'Public Sector', 'Africa'],
    },
    {
      id: 2,
      title: 'Decentralized Autonomous Organizations: The Future of Fundraising',
      description: 'Explore how DAOs are revolutionizing fundraising mechanisms, enabling transparent and democratic fund management for communities and organizations.',
      pages: 38,
      publishDate: 'February 2024',
      downloads: 980,
      category: 'DAO',
      fileSize: '1.8 MB',
      topics: ['DAO', 'Fundraising', 'Smart Contracts', 'Governance'],
    },
    {
      id: 3,
      title: 'Cybersecurity Threat Landscape 2024: East Africa Focus',
      description: 'An in-depth report on emerging cybersecurity threats facing organizations in East Africa, with actionable mitigation strategies and best practices.',
      pages: 52,
      publishDate: 'January 2024',
      downloads: 1540,
      category: 'Cybersecurity',
      fileSize: '3.1 MB',
      topics: ['Threat Intelligence', 'Risk Management', 'East Africa', 'Security'],
    },
    {
      id: 4,
      title: 'Smart Contract Security: Best Practices and Common Vulnerabilities',
      description: 'A technical guide covering smart contract security auditing methodologies, common vulnerabilities, and industry best practices for secure development.',
      pages: 60,
      publishDate: 'December 2023',
      downloads: 2100,
      category: 'Blockchain',
      fileSize: '2.7 MB',
      topics: ['Smart Contracts', 'Security', 'Auditing', 'Solidity'],
    },
    {
      id: 5,
      title: 'Digital Transformation in African Enterprises',
      description: 'Strategic insights on implementing digital transformation initiatives in African enterprises, with case studies and ROI analysis.',
      pages: 42,
      publishDate: 'November 2023',
      downloads: 890,
      category: 'Digital Transformation',
      fileSize: '2.0 MB',
      topics: ['Digital Transformation', 'Enterprise', 'Strategy', 'Africa'],
    },
    {
      id: 6,
      title: 'Penetration Testing Methodologies: A Comprehensive Guide',
      description: 'Detailed methodologies and frameworks for conducting effective penetration tests, from reconnaissance to reporting.',
      pages: 55,
      publishDate: 'October 2023',
      downloads: 1670,
      category: 'Cybersecurity',
      fileSize: '2.5 MB',
      topics: ['Penetration Testing', 'VAPT', 'Security Assessment', 'Methodology'],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FileText className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Whitepapers & Research</h1>
            <p className="text-xl text-purple-100">
              In-depth research, technical guides, and industry insights from our experts
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-b py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-purple-600">{whitepapers.length}</div>
              <div className="text-gray-600 text-sm">Whitepapers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">
                {whitepapers.reduce((sum, wp) => sum + wp.downloads, 0).toLocaleString()}
              </div>
              <div className="text-gray-600 text-sm">Downloads</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">
                {whitepapers.reduce((sum, wp) => sum + wp.pages, 0)}
              </div>
              <div className="text-gray-600 text-sm">Total Pages</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">Free</div>
              <div className="text-gray-600 text-sm">Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* Whitepapers Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {whitepapers.map((paper) => (
                <article
                  key={paper.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <span className="inline-block px-3 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded-full">
                          {paper.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{paper.title}</h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-4 line-clamp-3">{paper.description}</p>

                  {/* Topics */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {paper.topics.map((topic, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  {/* Meta Info */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{paper.publishDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      <span>{paper.pages} pages</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      <span>{paper.downloads.toLocaleString()} downloads</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      <span>{paper.fileSize}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-gray-100">
                    <button className="flex-1 px-4 py-2 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      Download PDF
                    </button>
                    <button className="px-4 py-2 border-2 border-purple-600 text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition">
                      Preview
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Get Notified of New Research</h2>
            <p className="text-purple-100 mb-8">
              Subscribe to receive notifications when we publish new whitepapers and research reports
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Custom Research CTA */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Need Custom Research?
            </h2>
            <p className="text-gray-600 mb-6">
              Our research team can conduct custom studies and produce tailored whitepapers for your organization
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition"
            >
              Request Custom Research
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

