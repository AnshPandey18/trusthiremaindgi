import { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/layout/Layout';
import { useRouter } from 'next/router';
import { FaEnvelope, FaLock, FaApple, FaGoogle, FaArrowRight, FaArrowLeft, FaHome, FaUser, FaBriefcase } from 'react-icons/fa';
import Link from 'next/link';
import { signIn } from 'next-auth/react';

const partnerLogos = [
  { name: 'WeChat', url: '#', className: 'text-white opacity-70' },
  { name: 'Booking.com', url: '#', className: 'text-white font-bold' },
  { name: 'Google', url: '#', className: 'text-white opacity-70' },
  { name: 'Spotify', url: '#', className: 'text-white opacity-70' },
  { name: 'strip', url: '#', className: 'text-white opacity-70' },
];

const Register = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
    agree: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }
    
    // Validate password length
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      setLoading(false);
      return;
    }
    
    if (!formData.agree) {
      setError('You must agree to the Terms & Privacy.');
      setLoading(false);
      return;
    }
    
    try {
      // Register the user
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Registration failed');
      }

      // Automatically log in the user after successful registration
      const result = await signIn('credentials', {
        redirect: false,
        email: formData.email,
        password: formData.password,
      });

      if (result?.error) {
        setError('Registration successful but login failed. Please try logging in.');
        setLoading(false);
        return;
      }

      // Redirect to dashboard after successful registration and login
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during registration');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <Link href="/" aria-label="Back to landing page" className="mr-3 group">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-emerald-50 transition">
                  <FaArrowLeft className="text-emerald-600 group-hover:text-emerald-700" />
                </span>
              </Link>
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xl mr-2">
                <span style={{fontWeight:700}}>T</span>
              </div>
              <span className="text-xl font-bold text-gray-800">TrustHire</span>
            </div>
            <div className="flex space-x-4">
              <Link href="/" className="flex items-center text-gray-700 hover:text-emerald-600 transition-colors">
                <FaHome className="mr-1" /> Home
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 items-stretch justify-center w-full max-w-7xl mx-auto shadow-xl rounded-2xl overflow-hidden my-8 bg-white">
        {/* Left: Registration Form */}
        <div className="w-full md:w-1/2 flex flex-col justify-between px-8 py-10 relative z-10 bg-white">
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-2">Create Your Account</h2>
            <p className="text-gray-500 mb-6">Join TrustHire to connect with top talent and opportunities</p>
            {/* Social Registration Buttons */}
            <div className="flex gap-3 mb-6">
              <button type="button" className="flex-1 flex items-center justify-center border border-gray-200 rounded-lg py-2 px-4 bg-white hover:bg-gray-50 transition">
                <FaGoogle className="mr-2 text-lg" /> Sign up with Google
              </button>
              <button type="button" className="flex-1 flex items-center justify-center border border-gray-200 rounded-lg py-2 px-4 bg-white hover:bg-gray-50 transition">
                <FaApple className="mr-2 text-lg" /> Sign up with Apple
              </button>
            </div>
            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="mx-4 text-gray-400 text-sm">or</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="First name"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="Last name"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="you@email.com"
                />
              </div>
              <div>
                <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Professional Role</label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option value="">Select your role</option>
                  <option value="developer">Developer</option>
                  <option value="designer">Designer</option>
                  <option value="manager">Project Manager</option>
                  <option value="consultant">Consultant</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="min 8 chars"
                />
              </div>
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="Confirm your password"
                />
              </div>
              <div className="flex items-center mb-2">
                <input
                  id="agree"
                  name="agree"
                  type="checkbox"
                  checked={formData.agree}
                  onChange={handleChange}
                  className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
                />
                <label htmlFor="agree" className="ml-2 block text-sm text-gray-700">
                  I agree to the <a href="#" className="text-emerald-600 hover:underline">Terms & Privacy</a>
                </label>
              </div>
              {error && <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded-lg">{error}</div>}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg py-3 mt-2 transition text-lg shadow-md disabled:opacity-60 flex items-center justify-center"
              >
                {loading ? 'Creating account...' : 'Create Account'}
                {!loading && <FaArrowRight className="ml-2" />}
              </button>
            </form>
            <div className="mt-6 text-center">
              <span className="text-sm text-gray-600">Already have an account?{' '}
                <Link href="/login" className="text-emerald-600 font-medium hover:underline">Log in</Link>
              </span>
            </div>
          </div>
          <div className="text-xs text-gray-400 text-center mt-8">© {new Date().getFullYear()} TrustHire, All rights Reserved</div>
        </div>
        {/* Right: Info Panel */}
        <div className="hidden md:flex w-1/2 flex-col justify-between bg-gradient-to-r from-emerald-600 to-blue-600 p-12 relative">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 mt-8">Join the TrustHire community</h2>
            <p className="text-white/80 mb-8">Connect with top talent and opportunities worldwide</p>
            {/* Registration Illustration Placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-white/10 p-6 flex flex-col items-center">
              <div className="w-full h-40 bg-white rounded-xl flex items-center justify-center text-emerald-600 font-bold text-2xl mb-4">
                Registration Image
              </div>
              <div className="w-2/3 h-10 bg-white rounded-lg flex items-center justify-center text-emerald-600 font-semibold text-lg">
                Profile Setup
              </div>
            </div>
          </div>
          {/* Partner Logos */}
          <div className="flex items-center justify-center gap-8 mt-12 mb-2">
            {partnerLogos.map(logo => (
              <span key={logo.name} className={logo.className}>{logo.name}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register; 