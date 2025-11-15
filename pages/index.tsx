import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  FaShieldAlt,
  FaHandshake,
  FaUserCheck,
  FaArrowRight,
  FaHome,
  FaSignInAlt,
  FaUserTie,
  FaUser,
  FaSearch,
  FaUserPlus,
  FaArrowLeft
} from 'react-icons/fa';
import { formatUsdToInr } from '../lib/currency';

const features = [
  {
    title: 'Verified Professionals',
    description: 'Work with thoroughly vetted experts in your field',
    icon: <FaUserCheck className="text-emerald-500" />
  },
  {
    title: 'Secure Collaboration',
    description: 'Built-in tools for safe and efficient project management',
    icon: <FaShieldAlt className="text-blue-500" />
  },
  {
    title: 'Trust-Based System',
    description: 'Transparent reviews and ratings from real clients',
    icon: <FaHandshake className="text-purple-500" />
  }
];

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xl mr-2">
                <span style={{fontWeight:700}}>T</span>
              </div>
              <span className="text-xl font-bold text-gray-800">TrustHire</span>
            </div>
            <div className="flex space-x-4">
              <Link href="/" className="flex items-center text-gray-700 hover:text-emerald-600 transition-colors">
                <FaHome className="mr-1" /> Home
              </Link>
              <Link href="/explore" className="flex items-center text-gray-700 hover:text-emerald-600 transition-colors">
                <FaSearch className="mr-1" /> Explore
              </Link>
              <a href="#pricing" className="flex items-center text-gray-700 hover:text-emerald-600 transition-colors">
                <FaUserTie className="mr-1" /> Pricing
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-6xl font-bold mb-8 text-gray-900"
            >
              Connect with Trusted Professionals
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-600 mb-12"
            >
              TrustHire brings together verified experts and clients in a secure, transparent platform
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/register" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700">
                Get Started
              </Link>
              <Link href="/explore" className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                Explore Tasks
              </Link>
              <a href="#pricing" className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-emerald-600 bg-white hover:bg-gray-50">
                See Pricing
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-900">Why Choose TrustHire</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="text-center p-8 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="text-5xl mb-6">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section (Merged) */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-900">Our Pricing</h1>
          <p className="text-xl text-center text-gray-600 mb-12">
            At TrustHire, we charge only a 5% commission fee—lower than the competition!
          </p>
          <div className="overflow-x-auto max-w-3xl mx-auto">
            <table className="table-auto w-full text-center border border-gray-300 rounded-lg shadow-md">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-4 text-gray-900 font-semibold">Platform</th>
                  <th className="border p-4 text-gray-900 font-semibold">Commission Fee</th>
                  <th className="border p-4 text-gray-900 font-semibold">For a ₹8,300 Project</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-4 text-gray-800">TrustHire</td>
                  <td className="border p-4 text-emerald-600">5%</td>
                  <td className="border p-4 text-emerald-600">{formatUsdToInr(5)}</td>
                </tr>
                <tr>
                  <td className="border p-4 text-gray-800">Fiverr</td>
                  <td className="border p-4 text-red-600">20%</td>
                  <td className="border p-4 text-red-600">{formatUsdToInr(20)}</td>
                </tr>
                <tr>
                  <td className="border p-4 text-gray-800">Upwork</td>
                  <td className="border p-4 text-orange-600">10-20%</td>
                  <td className="border p-4 text-orange-600">{formatUsdToInr(15)} (avg)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Start Your Journey Today</h2>
          <p className="text-xl mb-8 text-white/90">Join our community of trusted professionals and clients</p>
          <Link 
            href="/login" 
            className="inline-flex items-center bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg"
          >
            Create Your Account
            <FaArrowRight className="ml-2" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xl mr-2">
                  <span style={{fontWeight:700}}>T</span>
                </div>
                <span className="text-xl font-bold">TrustHire</span>
              </div>
              <p className="text-gray-400">Connecting trusted professionals with clients worldwide.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/login" className="text-gray-400 hover:text-white transition-colors">Login</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Community</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <ul className="space-y-2">
                <li className="text-gray-400">support@trusthire.com</li>
                <li className="text-gray-400">+1 (555) 123-4567</li>
                <li className="text-gray-400">123 Business Ave, Suite 100</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} TrustHire. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home; 