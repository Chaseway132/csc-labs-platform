'use client';

import Link from 'next/link';
import { FileText, Scale, AlertCircle } from 'lucide-react';

export default function TermsOfServicePage() {
  const lastUpdated = "January 2024";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Scale className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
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
                  <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700">
                    Please read these Terms of Service carefully before using the CSC Labs platform. 
                    By accessing or using our services, you agree to be bound by these terms.
                  </p>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed">
                These Terms of Service ("Terms") govern your access to and use of the Cyber Space Classics 
                Laboratories ("CSC Labs", "we", "us", or "our") platform, including our website, applications, 
                and services (collectively, the "Services").
              </p>
            </div>

            {/* Table of Contents */}
            <div className="mb-12 bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-4">Table of Contents</h2>
              <ol className="space-y-2 text-blue-600">
                <li><a href="#acceptance" className="hover:underline">1. Acceptance of Terms</a></li>
                <li><a href="#services" className="hover:underline">2. Description of Services</a></li>
                <li><a href="#accounts" className="hover:underline">3. User Accounts</a></li>
                <li><a href="#subscriptions" className="hover:underline">4. Subscriptions and Payments</a></li>
                <li><a href="#use" className="hover:underline">5. Acceptable Use</a></li>
                <li><a href="#intellectual" className="hover:underline">6. Intellectual Property</a></li>
                <li><a href="#blockchain" className="hover:underline">7. Blockchain and DAO Services</a></li>
                <li><a href="#liability" className="hover:underline">8. Limitation of Liability</a></li>
                <li><a href="#termination" className="hover:underline">9. Termination</a></li>
                <li><a href="#changes" className="hover:underline">10. Changes to Terms</a></li>
                <li><a href="#contact" className="hover:underline">11. Contact Information</a></li>
              </ol>
            </div>

            {/* Sections */}
            <div className="prose prose-lg max-w-none">
              
              {/* Section 1 */}
              <section id="acceptance" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">1. Acceptance of Terms</h2>
                <p className="text-gray-700 mb-4">
                  By creating an account, accessing, or using any part of our Services, you acknowledge 
                  that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.
                </p>
                <p className="text-gray-700">
                  If you do not agree to these Terms, you must not access or use our Services. If you are 
                  using our Services on behalf of an organization, you represent and warrant that you have 
                  the authority to bind that organization to these Terms.
                </p>
              </section>

              {/* Section 2 */}
              <section id="services" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">2. Description of Services</h2>
                <p className="text-gray-700 mb-4">
                  CSC Labs provides the following services:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>
                    <strong>Mwananchi DAO:</strong> A blockchain-based fundraising platform that enables 
                    transparent campaign management and donation tracking on the Polygon network.
                  </li>
                  <li>
                    <strong>Cybersecurity Services:</strong> Security audits, vulnerability assessments, 
                    penetration testing, and compliance consulting.
                  </li>
                  <li>
                    <strong>Corporate Training:</strong> Professional development courses in blockchain, 
                    cybersecurity, and related technologies.
                  </li>
                </ul>
                <p className="text-gray-700">
                  We reserve the right to modify, suspend, or discontinue any part of our Services at any 
                  time with or without notice.
                </p>
              </section>

              {/* Section 3 */}
              <section id="accounts" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">3. User Accounts</h2>
                
                <h3 className="text-xl font-semibold mb-3 text-gray-800">3.1 Account Creation</h3>
                <p className="text-gray-700 mb-4">
                  To access certain features of our Services, you must create an account. You agree to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain and promptly update your account information</li>
                  <li>Maintain the security of your password and account</li>
                  <li>Accept responsibility for all activities under your account</li>
                  <li>Notify us immediately of any unauthorized use</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">3.2 Account Eligibility</h3>
                <p className="text-gray-700 mb-4">
                  You must be at least 18 years old to create an account. By creating an account, you 
                  represent that you meet this age requirement and have the legal capacity to enter into 
                  these Terms.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">3.3 Account Security</h3>
                <p className="text-gray-700">
                  You are solely responsible for maintaining the confidentiality of your account credentials. 
                  CSC Labs will not be liable for any loss or damage arising from your failure to protect 
                  your account information.
                </p>
              </section>

              {/* Section 4 */}
              <section id="subscriptions" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">4. Subscriptions and Payments</h2>
                
                <h3 className="text-xl font-semibold mb-3 text-gray-800">4.1 Subscription Plans</h3>
                <p className="text-gray-700 mb-4">
                  We offer multiple subscription tiers (Bronze, Silver, Gold, Platinum) with varying features 
                  and campaign limits. Subscription fees are billed monthly in Kenyan Shillings (KES) unless 
                  otherwise specified.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">4.2 Payment Methods</h3>
                <p className="text-gray-700 mb-4">
                  We accept payments via M-Pesa and other approved payment methods. By providing payment 
                  information, you represent that you are authorized to use the payment method.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">4.3 Billing and Renewal</h3>
                <p className="text-gray-700 mb-4">
                  Subscriptions automatically renew at the end of each billing period unless cancelled. 
                  You will be charged the then-current subscription fee. We will provide notice of any 
                  fee changes at least 30 days in advance.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">4.4 Cancellation and Refunds</h3>
                <p className="text-gray-700 mb-4">
                  You may cancel your subscription at any time. Cancellations take effect at the end of 
                  the current billing period. We do not provide refunds for partial months or unused services, 
                  except as required by law or at our sole discretion.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">4.5 Transaction Fees</h3>
                <p className="text-gray-700">
                  Certain subscription plans may include transaction fees on DAO campaigns. These fees 
                  will be clearly disclosed before you create a campaign and are non-refundable.
                </p>
              </section>

              {/* Section 5 */}
              <section id="use" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">5. Acceptable Use</h2>
                
                <h3 className="text-xl font-semibold mb-3 text-gray-800">5.1 Permitted Use</h3>
                <p className="text-gray-700 mb-4">
                  You may use our Services only for lawful purposes and in accordance with these Terms.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">5.2 Prohibited Activities</h3>
                <p className="text-gray-700 mb-4">You agree NOT to:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Use the Services for any illegal or fraudulent purpose</li>
                  <li>Create campaigns for illegal activities or prohibited items</li>
                  <li>Misrepresent your identity or affiliation</li>
                  <li>Interfere with or disrupt the Services or servers</li>
                  <li>Attempt to gain unauthorized access to any part of the Services</li>
                  <li>Use automated systems (bots, scrapers) without permission</li>
                  <li>Transmit viruses, malware, or harmful code</li>
                  <li>Violate any applicable laws or regulations</li>
                  <li>Infringe on intellectual property rights</li>
                  <li>Harass, abuse, or harm other users</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">5.3 Campaign Content</h3>
                <p className="text-gray-700">
                  You are solely responsible for the content of your fundraising campaigns. Campaigns must 
                  comply with all applicable laws and must not contain false, misleading, or fraudulent information.
                </p>
              </section>

              {/* Section 6 */}
              <section id="intellectual" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">6. Intellectual Property</h2>
                
                <h3 className="text-xl font-semibold mb-3 text-gray-800">6.1 Our Property</h3>
                <p className="text-gray-700 mb-4">
                  The Services, including all content, features, and functionality, are owned by CSC Labs 
                  and are protected by copyright, trademark, and other intellectual property laws.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">6.2 Your Content</h3>
                <p className="text-gray-700 mb-4">
                  You retain ownership of content you submit to the Services. By submitting content, you 
                  grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and 
                  display your content solely for the purpose of providing the Services.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">6.3 Feedback</h3>
                <p className="text-gray-700">
                  Any feedback, suggestions, or ideas you provide about our Services become our property, 
                  and we may use them without restriction or compensation.
                </p>
              </section>

              {/* Section 7 */}
              <section id="blockchain" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">7. Blockchain and DAO Services</h2>
                
                <h3 className="text-xl font-semibold mb-3 text-gray-800">7.1 Blockchain Transactions</h3>
                <p className="text-gray-700 mb-4">
                  Transactions on the blockchain are irreversible. Once a transaction is confirmed on the 
                  Polygon network, it cannot be undone. You are responsible for ensuring transaction accuracy.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">7.2 Wallet Responsibility</h3>
                <p className="text-gray-700 mb-4">
                  You are solely responsible for securing your cryptocurrency wallet and private keys. 
                  CSC Labs does not have access to your wallet and cannot recover lost funds or private keys.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">7.3 Network Fees</h3>
                <p className="text-gray-700 mb-4">
                  Blockchain transactions require network fees (gas fees) paid to network validators. 
                  These fees are separate from our service fees and are not controlled by CSC Labs.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">7.4 No Investment Advice</h3>
                <p className="text-gray-700">
                  CSC Labs does not provide investment, financial, or legal advice. Cryptocurrency and 
                  blockchain technologies involve risk. You should consult with appropriate professionals 
                  before making financial decisions.
                </p>
              </section>

              {/* Section 8 */}
              <section id="liability" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">8. Limitation of Liability</h2>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">8.1 Disclaimer of Warranties</h3>
                <p className="text-gray-700 mb-4">
                  THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND,
                  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY,
                  FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">8.2 Limitation of Liability</h3>
                <p className="text-gray-700 mb-4">
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, CSC LABS SHALL NOT BE LIABLE FOR ANY INDIRECT,
                  INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFITS, DATA LOSS,
                  OR BUSINESS INTERRUPTION ARISING FROM YOUR USE OF THE SERVICES.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">8.3 Maximum Liability</h3>
                <p className="text-gray-700">
                  Our total liability to you for all claims arising from your use of the Services shall not
                  exceed the amount you paid us in the 12 months preceding the claim, or KES 10,000,
                  whichever is greater.
                </p>
              </section>

              {/* Section 9 */}
              <section id="termination" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">9. Termination</h2>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">9.1 Termination by You</h3>
                <p className="text-gray-700 mb-4">
                  You may terminate your account at any time by contacting us or using the account
                  deletion feature in your dashboard.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">9.2 Termination by Us</h3>
                <p className="text-gray-700 mb-4">
                  We may suspend or terminate your account if you violate these Terms, engage in fraudulent
                  activity, or for any other reason at our sole discretion, with or without notice.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">9.3 Effect of Termination</h3>
                <p className="text-gray-700">
                  Upon termination, your right to use the Services will immediately cease. We may retain
                  certain information as required by law or for legitimate business purposes. Blockchain
                  data will remain permanently on the blockchain.
                </p>
              </section>

              {/* Section 10 */}
              <section id="changes" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">10. Changes to Terms</h2>
                <p className="text-gray-700 mb-4">
                  We may update these Terms from time to time. We will notify you of material changes by:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Posting the updated Terms on our website</li>
                  <li>Updating the "Last Updated" date</li>
                  <li>Sending you an email notification (for significant changes)</li>
                </ul>
                <p className="text-gray-700">
                  Your continued use of the Services after changes become effective constitutes acceptance
                  of the updated Terms. If you do not agree to the changes, you must stop using the Services.
                </p>
              </section>

              {/* Section 11 */}
              <section id="contact" className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">11. Contact Information</h2>
                <p className="text-gray-700 mb-4">
                  If you have questions about these Terms, please contact us:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-2">
                    <strong>Cyber Space Classics Laboratories</strong>
                  </p>
                  <p className="text-gray-700 mb-2">
                    Email: <a href="mailto:legal@csclabs.co.ke" className="text-blue-600 hover:underline">legal@csclabs.co.ke</a>
                  </p>
                  <p className="text-gray-700 mb-2">
                    Phone: <a href="tel:+254700000000" className="text-blue-600 hover:underline">+254 700 000 000</a>
                  </p>
                  <p className="text-gray-700">
                    Address: Nairobi, Kenya
                  </p>
                </div>
              </section>

              {/* Additional Provisions */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">12. Additional Provisions</h2>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">12.1 Governing Law</h3>
                <p className="text-gray-700 mb-4">
                  These Terms are governed by the laws of Kenya, without regard to conflict of law principles.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">12.2 Dispute Resolution</h3>
                <p className="text-gray-700 mb-4">
                  Any disputes arising from these Terms or your use of the Services shall be resolved through
                  binding arbitration in Nairobi, Kenya, in accordance with the Arbitration Act of Kenya.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">12.3 Severability</h3>
                <p className="text-gray-700 mb-4">
                  If any provision of these Terms is found to be unenforceable, the remaining provisions
                  will remain in full force and effect.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-800">12.4 Entire Agreement</h3>
                <p className="text-gray-700">
                  These Terms, together with our Privacy Policy, constitute the entire agreement between
                  you and CSC Labs regarding the Services.
                </p>
              </section>

            </div>

            {/* Footer Links */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex flex-wrap gap-4 justify-center text-sm">
                <Link href="/legal/privacy" className="text-blue-600 hover:underline">
                  Privacy Policy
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

