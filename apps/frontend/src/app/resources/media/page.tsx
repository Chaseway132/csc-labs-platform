'use client';

import { Download, Image, FileText, Palette, Video } from 'lucide-react';

export default function MediaKitPage() {
  const brandAssets = [
    {
      category: 'Logos',
      icon: <Image className="w-6 h-6" />,
      items: [
        { name: 'Primary Logo (PNG)', size: '245 KB', format: 'PNG' },
        { name: 'Primary Logo (SVG)', size: '12 KB', format: 'SVG' },
        { name: 'Logo White Version', size: '198 KB', format: 'PNG' },
        { name: 'Logo Black Version', size: '201 KB', format: 'PNG' },
        { name: 'Logo Icon Only', size: '89 KB', format: 'PNG' },
      ],
    },
    {
      category: 'Brand Guidelines',
      icon: <FileText className="w-6 h-6" />,
      items: [
        { name: 'Complete Brand Guidelines', size: '3.2 MB', format: 'PDF' },
        { name: 'Typography Guide', size: '890 KB', format: 'PDF' },
        { name: 'Color Palette Reference', size: '450 KB', format: 'PDF' },
      ],
    },
    {
      category: 'Marketing Materials',
      icon: <Palette className="w-6 h-6" />,
      items: [
        { name: 'Product Screenshots', size: '5.4 MB', format: 'ZIP' },
        { name: 'Presentation Template', size: '2.1 MB', format: 'PPTX' },
        { name: 'Social Media Templates', size: '1.8 MB', format: 'ZIP' },
        { name: 'Email Signature Templates', size: '340 KB', format: 'HTML' },
      ],
    },
    {
      category: 'Media Assets',
      icon: <Video className="w-6 h-6" />,
      items: [
        { name: 'Company Overview Video', size: '45 MB', format: 'MP4' },
        { name: 'Product Demo Videos', size: '120 MB', format: 'ZIP' },
        { name: 'Team Photos', size: '8.5 MB', format: 'ZIP' },
      ],
    },
  ];

  const brandColors = [
    { name: 'Primary Blue', hex: '#2563EB', rgb: 'RGB(37, 99, 235)' },
    { name: 'Dark Blue', hex: '#1E40AF', rgb: 'RGB(30, 64, 175)' },
    { name: 'Light Blue', hex: '#60A5FA', rgb: 'RGB(96, 165, 250)' },
    { name: 'White', hex: '#FFFFFF', rgb: 'RGB(255, 255, 255)' },
    { name: 'Gray', hex: '#6B7280', rgb: 'RGB(107, 114, 128)' },
    { name: 'Dark Gray', hex: '#1F2937', rgb: 'RGB(31, 41, 55)' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Palette className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Media Kit</h1>
            <p className="text-xl text-purple-100 mb-8">
              Download our brand assets, logos, and marketing materials for press and promotional use
            </p>
            <button className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition flex items-center gap-2 mx-auto">
              <Download className="w-5 h-5" />
              Download Complete Media Kit
            </button>
          </div>
        </div>
      </section>

      {/* Brand Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">About CSC Labs</h2>
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="mb-4">
                <strong>Cyber Space Classics Laboratories (CSC Labs)</strong> is a leading technology company
                specializing in blockchain solutions, cybersecurity services, and corporate training. Founded in
                Kenya, we serve clients across Africa and globally.
              </p>
              <p className="mb-4">
                Our flagship product, <strong>Mwananchi DAO</strong>, is revolutionizing transparent fundraising
                and governance through blockchain technology. We also provide comprehensive cybersecurity services
                including penetration testing, security audits, and compliance consulting.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="bg-purple-50 p-6 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600 mb-2">2020</div>
                  <div className="text-gray-700">Founded</div>
                </div>
                <div className="bg-purple-50 p-6 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600 mb-2">500+</div>
                  <div className="text-gray-700">Clients Served</div>
                </div>
                <div className="bg-purple-50 p-6 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600 mb-2">15+</div>
                  <div className="text-gray-700">Countries</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Colors */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Brand Colors</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {brandColors.map((color, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div
                    className="h-32"
                    style={{ backgroundColor: color.hex }}
                  ></div>
                  <div className="p-4">
                    <div className="font-semibold text-gray-900 mb-2">{color.name}</div>
                    <div className="text-sm text-gray-600 mb-1">{color.hex}</div>
                    <div className="text-sm text-gray-600">{color.rgb}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand Assets */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Brand Assets</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {brandAssets.map((category, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{category.category}</h3>
                  </div>

                  {/* Items */}
                  <div className="space-y-3">
                    {category.items.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className="bg-white rounded-lg p-4 flex items-center justify-between hover:shadow-md transition"
                      >
                        <div>
                          <div className="font-medium text-gray-900">{item.name}</div>
                          <div className="text-sm text-gray-500">
                            {item.format} • {item.size}
                          </div>
                        </div>
                        <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition">
                          <Download className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Usage Guidelines */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Usage Guidelines</h2>
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    ✅ Do's
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Use our official logos and brand colors as provided</li>
                    <li>• Maintain adequate clear space around the logo</li>
                    <li>• Use high-resolution versions for print materials</li>
                    <li>• Follow our brand guidelines for typography and color usage</li>
                    <li>• Contact us for permission before using in commercial contexts</li>
                  </ul>
                </div>
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    ❌ Don'ts
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Don't alter, rotate, or distort the logo</li>
                    <li>• Don't change the brand colors or create new color combinations</li>
                    <li>• Don't use outdated or unofficial versions of the logo</li>
                    <li>• Don't place the logo on busy backgrounds that reduce legibility</li>
                    <li>• Don't use our brand assets to imply endorsement without permission</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Press Contact */}
      <section className="bg-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Press & Media Inquiries</h2>
            <p className="text-purple-100 mb-8">
              For press releases, interviews, or media partnerships, please contact our communications team
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:press@csclabs.co.ke"
                className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition"
              >
                press@csclabs.co.ke
              </a>
              <a
                href="/contact"
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition"
              >
                Contact Form
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

