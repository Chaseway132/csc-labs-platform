'use client';

import Link from 'next/link';
import { Shield, Lock, Eye, Database } from 'lucide-react';

export default function PrivacyPolicyPage() {
  const lastUpdated = "January 2024";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Shield className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-blue-100">
              Last Updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8 md:p-12">
            
            {/* Introduction */}
            <div className="mb-8">
              <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700">
                    Your privacy is important to us. This Privacy Policy explains how we collect, use, 
                    disclose, and safeguard your information when you use our Services.
                  </p>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed">
                Cyber Space Classics Laboratories ("CSC Labs", "we", "us", or "our") is committed to 
                protecting your privacy. This Privacy Policy describes our practices regarding the collection, 
                use, and disclosure of information through our platform and services.
              </p>
            </div>

            {/* Table of Contents */}
            <div className="mb-12 bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-4">Table of Contents</h2>
              <ol className="space-y-2 text-blue-600">
                <li><a href="#collection" className="hover:underline">1. Information We Collect</a></li>
                <li><a href="#usage" className="hover:underline">2. How We Use Your Information</a></li>
                <li><a href="#sharing" className="hover:underline">3. Information Sharing and Disclosure</a></li>
                <li><a href="#blockchain" className="hover:underline">4. Blockchain Data</a></li>
                <li><a href="#security" className="hover:underline">5. Data Security</a></li>
                <li><a href="#retention" className="hover:underline">6. Data Retention</a></li>
                <li><a href="#rights" className="hover:underline">7. Your Privacy Rights</a></li>
                <li><a href="#cookies" className="hover:underline">8. Cookies and Tracking</a></li>
                <li><a href="#international" className="hover:underline">9. International Data Transfers</a></li>
                <li><a href="#children" className="hover:underline">10. Children's Privacy</a></li>
                <li><a href="#changes" className="hover:underline">11. Changes to This Policy</a></li>
                <li><a href="#contact" className="hover:underline">12. Contact Us</a></li>
              </ol>
            </div>

            {/* Sections */}
            <div className="prose prose-lg max-w-none">
              
              {/* Section 1 */}
              <section id="collection" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">1. Information We Collect</h2>
                
                <h3 className="text-xl font-semibold mb-3 text-gray-800">1.1 Information You Provide</h3>
                <p className="text-gray-700 mb-4">We collect information you provide directly to us:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li><strong>Account Information:</strong> Name, email address, phone number, password</li>
                  <li><strong>Profile Information:</strong> Organization details, wallet addresses</li>
                  <li><strong>Payment Information:</strong> M-Pesa phone number, transaction details</li>
                  <li><strong>Campaign Information:</strong> Campaign titles, descriptions, goals, beneficiary details</li>
                  <li><strong>Communications:</strong> Messages, support requests, feedback</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">1.2 Automatically Collected Information</h3>
                <p className="text-gray-700 mb-4">We automatically collect certain information:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li><strong>Usage Data:</strong> Pages visited, features used, time spent, click patterns</li>
                  <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers</li>
                  <li><strong>Location Data:</strong> General location based on IP address</li>
                  <li><strong>Cookies and Similar Technologies:</strong> Session data, preferences</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">1.3 Information from Third Parties</h3>
                <p className="text-gray-700">
                  We may receive information from payment processors (M-Pesa), blockchain networks (Polygon), 
                  and analytics providers to enhance our Services.
                </p>
              </section>

              {/* Section 2 */}
              <section id="usage" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">2. How We Use Your Information</h2>
                <p className="text-gray-700 mb-4">We use collected information for the following purposes:</p>
                
                <h3 className="text-xl font-semibold mb-3 text-gray-800">2.1 Service Provision</h3>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Create and manage your account</li>
                  <li>Process payments and subscriptions</li>
                  <li>Enable campaign creation and management</li>
                  <li>Facilitate blockchain transactions</li>
                  <li>Provide customer support</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">2.2 Communication</h3>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Send transactional emails (receipts, confirmations)</li>
                  <li>Provide service updates and announcements</li>
                  <li>Respond to inquiries and support requests</li>
                  <li>Send marketing communications (with your consent)</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">2.3 Improvement and Analytics</h3>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Analyze usage patterns and trends</li>
                  <li>Improve our Services and user experience</li>
                  <li>Develop new features and services</li>
                  <li>Conduct research and analytics</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">2.4 Security and Compliance</h3>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Detect and prevent fraud and abuse</li>
                  <li>Ensure platform security</li>
                  <li>Comply with legal obligations</li>
                  <li>Enforce our Terms of Service</li>
                </ul>
              </section>

              {/* Section 3 */}
              <section id="sharing" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">3. Information Sharing and Disclosure</h2>
                <p className="text-gray-700 mb-4">We may share your information in the following circumstances:</p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">3.1 Service Providers</h3>
                <p className="text-gray-700 mb-4">
                  We share information with third-party service providers who perform services on our behalf:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Payment processors (M-Pesa, Safaricom)</li>
                  <li>Cloud hosting providers (MongoDB Atlas, Vercel, Render)</li>
                  <li>Email service providers</li>
                  <li>Analytics providers</li>
                  <li>Customer support tools</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">3.2 Public Information</h3>
                <p className="text-gray-700 mb-4">
                  Campaign information you choose to make public (campaign titles, descriptions, goals) 
                  may be visible to other users and the general public.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">3.3 Legal Requirements</h3>
                <p className="text-gray-700 mb-4">
                  We may disclose information if required by law, court order, or government request, or 
                  to protect our rights, property, or safety.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">3.4 Business Transfers</h3>
                <p className="text-gray-700">
                  In the event of a merger, acquisition, or sale of assets, your information may be 
                  transferred to the acquiring entity.
                </p>
              </section>

              {/* Section 4 */}
              <section id="blockchain" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">4. Blockchain Data</h2>
                
                <h3 className="text-xl font-semibold mb-3 text-gray-800">4.1 Public Nature of Blockchain</h3>
                <p className="text-gray-700 mb-4">
                  Transactions on the Polygon blockchain are publicly visible and permanently recorded. 
                  This includes wallet addresses, transaction amounts, and timestamps. This data cannot 
                  be deleted or modified once recorded on the blockchain.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">4.2 Wallet Addresses</h3>
                <p className="text-gray-700 mb-4">
                  Your cryptocurrency wallet address may be visible to other users when you create campaigns 
                  or make donations. We do not control the privacy of blockchain data.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">4.3 IPFS Storage</h3>
                <p className="text-gray-700">
                  Campaign documents stored on IPFS (InterPlanetary File System) are distributed and may 
                  be accessible to anyone with the content hash. Do not upload sensitive personal information 
                  to IPFS.
                </p>
              </section>

              {/* Section 5 */}
              <section id="security" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">5. Data Security</h2>
                <p className="text-gray-700 mb-4">
                  We implement appropriate technical and organizational measures to protect your information:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Encryption of data in transit (HTTPS/TLS)</li>
                  <li>Encryption of sensitive data at rest</li>
                  <li>Secure password hashing (bcrypt)</li>
                  <li>Regular security audits and assessments</li>
                  <li>Access controls and authentication</li>
                  <li>Monitoring and logging of security events</li>
                </ul>
                <p className="text-gray-700">
                  However, no method of transmission or storage is 100% secure. While we strive to protect 
                  your information, we cannot guarantee absolute security.
                </p>
              </section>

              {/* Section 6 */}
              <section id="retention" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">6. Data Retention</h2>
                <p className="text-gray-700 mb-4">
                  We retain your information for as long as necessary to provide our Services and comply 
                  with legal obligations:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li><strong>Account Data:</strong> Retained while your account is active and for 3 years after closure</li>
                  <li><strong>Transaction Records:</strong> Retained for 7 years for tax and compliance purposes</li>
                  <li><strong>Campaign Data:</strong> Retained indefinitely for transparency and audit purposes</li>
                  <li><strong>Communications:</strong> Retained for 2 years unless deletion is requested</li>
                </ul>
                <p className="text-gray-700">
                  Note: Blockchain data is permanent and cannot be deleted by CSC Labs.
                </p>
              </section>

              {/* Section 7 */}
              <section id="rights" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">7. Your Privacy Rights</h2>
                <p className="text-gray-700 mb-4">
                  Depending on your location, you may have the following rights:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li><strong>Access:</strong> Request a copy of your personal information</li>
                  <li><strong>Correction:</strong> Request correction of inaccurate information</li>
                  <li><strong>Deletion:</strong> Request deletion of your information (subject to legal requirements)</li>
                  <li><strong>Portability:</strong> Request transfer of your data to another service</li>
                  <li><strong>Objection:</strong> Object to certain processing of your information</li>
                  <li><strong>Restriction:</strong> Request restriction of processing</li>
                  <li><strong>Withdraw Consent:</strong> Withdraw consent for marketing communications</li>
                </ul>
                <p className="text-gray-700">
                  To exercise these rights, contact us at privacy@csclabs.co.ke. We will respond within 
                  30 days of receiving your request.
                </p>
              </section>

              {/* Section 8 */}
              <section id="cookies" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">8. Cookies and Tracking</h2>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">8.1 Types of Cookies</h3>
                <p className="text-gray-700 mb-4">We use the following types of cookies:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li><strong>Essential Cookies:</strong> Required for the Services to function</li>
                  <li><strong>Functional Cookies:</strong> Remember your preferences and settings</li>
                  <li><strong>Analytics Cookies:</strong> Help us understand how you use our Services</li>
                  <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements (with consent)</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">8.2 Cookie Management</h3>
                <p className="text-gray-700">
                  You can control cookies through your browser settings. Note that disabling certain cookies
                  may affect the functionality of our Services.
                </p>
              </section>

              {/* Section 9 */}
              <section id="international" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">9. International Data Transfers</h2>
                <p className="text-gray-700 mb-4">
                  Your information may be transferred to and processed in countries other than Kenya,
                  including countries that may not have the same data protection laws as your jurisdiction.
                </p>
                <p className="text-gray-700">
                  By using our Services, you consent to the transfer of your information to our facilities
                  and service providers located around the world. We ensure appropriate safeguards are in
                  place to protect your information in accordance with this Privacy Policy.
                </p>
              </section>

              {/* Section 10 */}
              <section id="children" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">10. Children's Privacy</h2>
                <p className="text-gray-700 mb-4">
                  Our Services are not intended for individuals under the age of 18. We do not knowingly
                  collect personal information from children under 18.
                </p>
                <p className="text-gray-700">
                  If we become aware that we have collected personal information from a child under 18,
                  we will take steps to delete such information. If you believe we have collected information
                  from a child, please contact us immediately at privacy@csclabs.co.ke.
                </p>
              </section>

              {/* Section 11 */}
              <section id="changes" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">11. Changes to This Policy</h2>
                <p className="text-gray-700 mb-4">
                  We may update this Privacy Policy from time to time to reflect changes in our practices,
                  technology, legal requirements, or other factors.
                </p>
                <p className="text-gray-700 mb-4">
                  We will notify you of material changes by:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Posting the updated Privacy Policy on our website</li>
                  <li>Updating the "Last Updated" date at the top of this page</li>
                  <li>Sending you an email notification (for significant changes)</li>
                  <li>Displaying a prominent notice on our platform</li>
                </ul>
                <p className="text-gray-700">
                  We encourage you to review this Privacy Policy periodically. Your continued use of the
                  Services after changes become effective constitutes acceptance of the updated Privacy Policy.
                </p>
              </section>

              {/* Section 12 */}
              <section id="contact" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">12. Contact Us</h2>
                <p className="text-gray-700 mb-4">
                  If you have questions, concerns, or requests regarding this Privacy Policy or our data
                  practices, please contact us:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-2">
                    <strong>Data Protection Officer</strong>
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>Cyber Space Classics Laboratories</strong>
                  </p>
                  <p className="text-gray-700 mb-2">
                    Email: <a href="mailto:privacy@csclabs.co.ke" className="text-blue-600 hover:underline">privacy@csclabs.co.ke</a>
                  </p>
                  <p className="text-gray-700 mb-2">
                    Phone: <a href="tel:+254700000000" className="text-blue-600 hover:underline">+254 700 000 000</a>
                  </p>
                  <p className="text-gray-700">
                    Address: Nairobi, Kenya
                  </p>
                </div>
                <p className="text-gray-700 mt-4">
                  We will respond to your inquiry within 30 days of receipt.
                </p>
              </section>

              {/* Summary */}
              <section className="mb-10 bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">Privacy Summary</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Database className="w-5 h-5 text-blue-600" />
                      What We Collect
                    </h3>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Account and profile information</li>
                      <li>• Payment and transaction data</li>
                      <li>• Usage and device information</li>
                      <li>• Campaign content</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Eye className="w-5 h-5 text-blue-600" />
                      How We Use It
                    </h3>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Provide and improve Services</li>
                      <li>• Process payments</li>
                      <li>• Send communications</li>
                      <li>• Ensure security</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-blue-600" />
                      How We Protect It
                    </h3>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Encryption (HTTPS/TLS)</li>
                      <li>• Secure password hashing</li>
                      <li>• Regular security audits</li>
                      <li>• Access controls</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Lock className="w-5 h-5 text-blue-600" />
                      Your Rights
                    </h3>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Access your data</li>
                      <li>• Request corrections</li>
                      <li>• Request deletion</li>
                      <li>• Withdraw consent</li>
                    </ul>
                  </div>
                </div>
              </section>

            </div>

            {/* Footer Links */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex flex-wrap gap-4 justify-center text-sm">
                <Link href="/legal/terms" className="text-blue-600 hover:underline">
                  Terms of Service
                </Link>
                <span className="text-gray-400">•</span>
                <Link href="/contact" className="text-blue-600 hover:underline">
                  Contact Us
                </Link>
                <span className="text-gray-400">•</span>
                <Link href="/" className="text-blue-600 hover:underline">
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

