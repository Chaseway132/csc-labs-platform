'use client';

import { Check, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

export default function PricingPage() {
  const oneTimePackages = [
    {
      name: 'Bronze',
      price: '1,000',
      contributors: 'Up to 500',
      duration: '30 days',
      features: ['Basic analytics', 'Email support', 'Standard branding']
    },
    {
      name: 'Silver',
      price: '2,500',
      contributors: 'Up to 3,000',
      duration: '60 days',
      features: ['Advanced analytics', 'Priority support', 'Custom branding', 'SMS notifications']
    },
    {
      name: 'Gold',
      price: '5,000',
      contributors: 'Up to 10,000',
      duration: '90 days',
      features: ['Premium analytics', '24/7 support', 'Full branding', 'SMS + Email', 'Dedicated manager'],
      popular: true
    },
    {
      name: 'Platinum',
      price: '10,000+',
      contributors: '10,000+',
      duration: 'Custom',
      features: ['Enterprise analytics', 'White-glove support', 'Complete customization', 'All channels', 'SLA guarantee']
    }
  ];

  const saasSubscriptions = [
    {
      name: 'Starter',
      price: '1,000',
      contributors: 'Up to 500',
      campaigns: '1 active campaign',
      features: ['Basic dashboard', 'Email support', 'Standard features']
    },
    {
      name: 'Growth',
      price: '2,500',
      contributors: 'Up to 3,000',
      campaigns: '3 active campaigns',
      features: ['Advanced dashboard', 'Priority support', 'Custom branding', 'API access']
    },
    {
      name: 'Professional',
      price: '5,000',
      contributors: 'Up to 10,000',
      campaigns: 'Unlimited campaigns',
      features: ['Premium dashboard', '24/7 support', 'Full branding', 'API + Webhooks', 'Analytics export'],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '10,000+',
      contributors: '10,000+',
      campaigns: 'Unlimited campaigns',
      features: ['Enterprise dashboard', 'Dedicated support', 'White-label', 'Custom integrations', 'SLA + Training']
    }
  ];

  const addOns = [
    { name: 'Custom Branding', price: 'KES 1,000', description: 'Add your logo, colors, and brand identity' },
    { name: 'Blockchain Certificate', price: 'KES 500', description: 'Verifiable certificate of contribution' },
    { name: 'SMS Notifications', price: 'KES 2 per SMS', description: 'Real-time SMS alerts to donors' },
    { name: 'Extra Duration', price: 'KES 500 per 30 days', description: 'Extend your campaign duration' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <h1 className="text-5xl font-bold mb-6">
                Simple, Transparent Pricing
              </h1>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-xl text-primary-100 mb-8">
                Choose the plan that fits your needs and launch your fundraising DAO today
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* One-Time Fundraising Packages */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="text-4xl font-bold mb-4">One-Time Fundraising Packages</h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-xl text-gray-600">Perfect for single events and short-term campaigns</p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {oneTimePackages.map((pkg, index) => (
              <Reveal
                key={index}
                className={`bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow ${
                  pkg.popular ? 'ring-2 ring-primary-600 relative' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                      <Sparkles className="w-4 h-4" />
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <div className="text-4xl font-bold text-primary-600 mb-4">
                    KES {pkg.price}
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>{pkg.contributors} contributors</div>
                    <div>{pkg.duration}</div>
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className={`block text-center py-3 px-6 rounded-lg font-semibold transition ${
                    pkg.popular
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Monthly SaaS Subscriptions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="text-4xl font-bold mb-4">Monthly SaaS Subscriptions</h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-xl text-gray-600">For organizations running ongoing campaigns</p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {saasSubscriptions.map((sub, index) => (
              <Reveal
                key={index}
                className={`bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow ${
                  sub.popular ? 'ring-2 ring-primary-600 relative' : ''
                }`}
              >
                {sub.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                      <Sparkles className="w-4 h-4" />
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{sub.name}</h3>
                  <div className="text-4xl font-bold text-primary-600 mb-1">
                    KES {sub.price}
                  </div>
                  <div className="text-sm text-gray-500 mb-4">/month</div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>{sub.contributors} contributors</div>
                    <div>{sub.campaigns}</div>
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  {sub.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className={`block text-center py-3 px-6 rounded-lg font-semibold transition ${
                    sub.popular
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Subscribe Now
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="text-4xl font-bold mb-4">Add-ons</h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-xl text-gray-600">Enhance your campaign with optional features</p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {addOns.map((addon, index) => (
              <Reveal key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold mb-2">{addon.name}</h3>
                <div className="text-2xl font-bold text-primary-600 mb-3">{addon.price}</div>
                <p className="text-gray-600 text-sm">{addon.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            </Reveal>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <Reveal className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">What's the difference between one-time and subscription plans?</h3>
              <p className="text-gray-600">
                One-time packages are perfect for single events with a fixed duration (30-90 days).
                Subscription plans are ideal for organizations running multiple or ongoing campaigns.
              </p>
            </Reveal>

            <Reveal className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">Can I upgrade or downgrade my plan?</h3>
              <p className="text-gray-600">
                Yes! You can upgrade or downgrade your subscription plan at any time.
                Changes take effect at the start of your next billing cycle.
              </p>
            </Reveal>

            <Reveal className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">What payment methods do you accept?</h3>
              <p className="text-gray-600">
                We accept M-Pesa, bank transfers, and cryptocurrency payments (USDC, MATIC) on the Polygon network.
              </p>
            </Reveal>

            <Reveal className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">Is there a free trial?</h3>
              <p className="text-gray-600">
                Yes! We offer a 14-day free trial on all subscription plans. No credit card required.
              </p>
            </Reveal>

            <Reveal className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">What happens if I exceed my contributor limit?</h3>
              <p className="text-gray-600">
                You'll be notified when approaching your limit. You can upgrade to a higher tier or
                purchase additional capacity as an add-on.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Choose the plan that fits your needs and launch your fundraising DAO today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-50 transition"
            >
              Start Free Trial
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-600 transition"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
