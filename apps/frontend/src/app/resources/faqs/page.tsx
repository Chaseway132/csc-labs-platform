'use client';

import { useState } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const faqCategories = [
    {
      category: 'General',
      icon: '🏢',
      faqs: [
        {
          question: 'What is CSC Labs?',
          answer: 'CSC Labs (Cyber Space Classics Laboratories) is a leading technology company specializing in blockchain solutions, cybersecurity services, and corporate training. We help organizations leverage cutting-edge technology for transparency, security, and growth.',
        },
        {
          question: 'Where is CSC Labs located?',
          answer: 'We are headquartered in Nairobi, Kenya, with operations across East Africa. We serve clients globally through our digital platforms and remote services.',
        },
        {
          question: 'How can I get started with CSC Labs services?',
          answer: 'You can get started by browsing our services, selecting a plan that fits your needs, and signing up through our website. Our team will reach out to guide you through the onboarding process.',
        },
      ],
    },
    {
      category: 'Mwananchi DAO',
      icon: '🔗',
      faqs: [
        {
          question: 'What is Mwananchi DAO?',
          answer: 'Mwananchi DAO is our blockchain-based fundraising and governance platform that enables transparent, decentralized decision-making and fund management for organizations, communities, and projects.',
        },
        {
          question: 'How does the DAO voting system work?',
          answer: 'Token holders can propose and vote on initiatives. Each token represents voting power, and decisions are executed automatically through smart contracts once consensus is reached.',
        },
        {
          question: 'Is Mwananchi DAO secure?',
          answer: 'Yes! Our smart contracts are audited by leading security firms, and we implement industry-best practices for blockchain security. All transactions are transparent and immutable on the blockchain.',
        },
        {
          question: 'What blockchain does Mwananchi DAO use?',
          answer: 'Mwananchi DAO is built on Ethereum and compatible EVM chains, ensuring security, decentralization, and wide ecosystem support.',
        },
      ],
    },
    {
      category: 'Cybersecurity',
      icon: '🛡️',
      faqs: [
        {
          question: 'What cybersecurity services do you offer?',
          answer: 'We offer comprehensive cybersecurity services including Vulnerability Assessment and Penetration Testing (VAPT), security audits, incident response, compliance consulting, and ongoing security monitoring.',
        },
        {
          question: 'How long does a penetration test take?',
          answer: 'The duration depends on the scope and complexity of your infrastructure. Typically, a standard penetration test takes 1-2 weeks, including planning, testing, and reporting phases.',
        },
        {
          question: 'Do you provide compliance certifications?',
          answer: 'Yes, we help organizations achieve compliance with standards like ISO 27001, PCI DSS, GDPR, and local regulatory requirements. We provide gap analysis, implementation support, and audit preparation.',
        },
        {
          question: 'What is included in a security audit?',
          answer: 'Our security audits include comprehensive assessment of your infrastructure, applications, policies, and procedures. You receive a detailed report with findings, risk ratings, and actionable remediation recommendations.',
        },
      ],
    },
    {
      category: 'Corporate Training',
      icon: '🎓',
      faqs: [
        {
          question: 'What training programs do you offer?',
          answer: 'We offer training in blockchain development, smart contract security, cybersecurity fundamentals, penetration testing, Web3 technologies, and custom programs tailored to your organization\'s needs.',
        },
        {
          question: 'Are the training programs certified?',
          answer: 'Yes, participants receive certificates of completion for all our training programs. We also offer preparation courses for industry certifications like CEH, CISSP, and blockchain certifications.',
        },
        {
          question: 'Can training be customized for our team?',
          answer: 'Absolutely! We specialize in creating custom training programs aligned with your organization\'s specific goals, skill levels, and technology stack.',
        },
        {
          question: 'Do you offer online or in-person training?',
          answer: 'We offer both! Choose from live online sessions, in-person workshops at your location, or hybrid formats. All options include hands-on labs and real-world scenarios.',
        },
      ],
    },
    {
      category: 'Pricing & Billing',
      icon: '💳',
      faqs: [
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept M-Pesa, bank transfers, credit/debit cards, and cryptocurrency payments. Enterprise clients can also arrange invoicing and payment terms.',
        },
        {
          question: 'Can I upgrade or downgrade my subscription?',
          answer: 'Yes, you can change your subscription plan at any time. Upgrades take effect immediately, while downgrades apply at the next billing cycle.',
        },
        {
          question: 'Do you offer refunds?',
          answer: 'We offer a 14-day money-back guarantee for new subscriptions. For services, refund eligibility depends on the specific terms outlined in your service agreement.',
        },
        {
          question: 'Are there discounts for long-term commitments?',
          answer: 'Yes! We offer discounts for annual subscriptions and multi-service packages. Contact our sales team for custom enterprise pricing.',
        },
      ],
    },
    {
      category: 'Technical Support',
      icon: '🔧',
      faqs: [
        {
          question: 'How can I get technical support?',
          answer: 'Our support team is available 24/7 via email, phone, and live chat. Premium and Enterprise customers also have access to dedicated account managers and priority support.',
        },
        {
          question: 'What is your average response time?',
          answer: 'We respond to support requests within 2 hours for critical issues and 24 hours for general inquiries. Enterprise customers receive priority support with faster response times.',
        },
        {
          question: 'Do you provide implementation support?',
          answer: 'Yes! All our services include implementation support. Our technical team will guide you through setup, integration, and best practices to ensure successful deployment.',
        },
      ],
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <HelpCircle className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Frequently Asked Questions</h1>
            <p className="text-xl text-purple-100 mb-8">
              Find answers to common questions about our services, pricing, and support
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQs by Category */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {faqCategories.map((categoryData, catIndex) => (
              <div key={catIndex}>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-4xl">{categoryData.icon}</span>
                  <h2 className="text-3xl font-bold text-gray-900">{categoryData.category}</h2>
                </div>

                {/* FAQs */}
                <div className="space-y-4">
                  {categoryData.faqs.map((faq, faqIndex) => {
                    const globalIndex = catIndex * 100 + faqIndex;
                    const isOpen = openIndex === globalIndex;

                    return (
                      <div
                        key={faqIndex}
                        className="bg-white rounded-lg shadow-md overflow-hidden"
                      >
                        <button
                          onClick={() => toggleFAQ(globalIndex)}
                          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition"
                        >
                          <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                          <ChevronDown
                            className={`w-5 h-5 text-purple-600 flex-shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-4 text-gray-600 border-t border-gray-100 pt-4">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support CTA */}
      <section className="bg-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-purple-100 mb-8">
              Our support team is here to help you 24/7
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition"
              >
                Contact Support
              </a>
              <a
                href="mailto:support@csclabs.co.ke"
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

