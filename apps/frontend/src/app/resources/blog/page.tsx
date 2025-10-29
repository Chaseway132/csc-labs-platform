'use client';

import Link from 'next/link';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: 'Understanding Blockchain Transparency in Governance',
      excerpt: 'Explore how blockchain technology is revolutionizing transparency in organizational governance and public sector operations.',
      author: 'Dr. James Kimani',
      date: 'March 15, 2024',
      category: 'Blockchain',
      readTime: '5 min read',
      image: '/images/blog/blockchain-governance.jpg',
    },
    {
      id: 2,
      title: 'Top 10 Cybersecurity Threats in 2024',
      excerpt: 'Stay ahead of emerging cyber threats with our comprehensive guide to the most critical security challenges facing organizations today.',
      author: 'Sarah Mwangi',
      date: 'March 10, 2024',
      category: 'Cybersecurity',
      readTime: '8 min read',
      image: '/images/blog/cyber-threats.jpg',
    },
    {
      id: 3,
      title: 'How DAOs Are Transforming Fundraising in Africa',
      excerpt: 'Discover how Decentralized Autonomous Organizations are creating new opportunities for transparent fundraising across the continent.',
      author: 'Peter Ochieng',
      date: 'March 5, 2024',
      category: 'DAO',
      readTime: '6 min read',
      image: '/images/blog/dao-africa.jpg',
    },
    {
      id: 4,
      title: 'Best Practices for Penetration Testing',
      excerpt: 'Learn the essential methodologies and techniques for conducting effective penetration tests to secure your infrastructure.',
      author: 'Grace Wanjiru',
      date: 'February 28, 2024',
      category: 'Cybersecurity',
      readTime: '10 min read',
      image: '/images/blog/pen-testing.jpg',
    },
    {
      id: 5,
      title: 'Corporate Training: Upskilling Your Team for Web3',
      excerpt: 'Prepare your organization for the future with comprehensive Web3 and blockchain training programs.',
      author: 'Dr. James Kimani',
      date: 'February 20, 2024',
      category: 'Training',
      readTime: '7 min read',
      image: '/images/blog/web3-training.jpg',
    },
    {
      id: 6,
      title: 'Smart Contract Security: Common Vulnerabilities',
      excerpt: 'Identify and prevent common security vulnerabilities in smart contracts with our expert guide.',
      author: 'Sarah Mwangi',
      date: 'February 15, 2024',
      category: 'Blockchain',
      readTime: '9 min read',
      image: '/images/blog/smart-contract-security.jpg',
    },
  ];

  const categories = ['All', 'Blockchain', 'Cybersecurity', 'DAO', 'Training'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Blog & Articles</h1>
            <p className="text-xl text-purple-100">
              Insights, tutorials, and thought leadership on blockchain, cybersecurity, and digital transformation
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-2 rounded-full font-medium transition ${
                  category === 'All'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden group"
                >
                  {/* Image Placeholder */}
                  <div className="h-48 bg-gradient-to-br from-purple-400 to-purple-600 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-white text-6xl opacity-20">
                      📝
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Category Badge */}
                    <div className="flex items-center gap-2 mb-3">
                      <Tag className="w-4 h-4 text-purple-600" />
                      <span className="text-sm font-semibold text-purple-600">{post.category}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                    {/* Meta Info */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{post.readTime}</span>
                      <Link
                        href={`/resources/blog/${post.id}`}
                        className="flex items-center gap-2 text-purple-600 font-semibold hover:gap-3 transition-all"
                      >
                        Read More
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-purple-100 mb-8">
              Get the latest articles, insights, and updates delivered directly to your inbox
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
    </div>
  );
}

