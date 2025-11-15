import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  FaSearch, 
  FaFilter, 
  FaStar, 
  FaClock, 
  FaPalette, 
  FaPencilAlt, 
  FaImage, 
  FaFont, 
  FaTshirt, 
  FaBox,
  FaCheckCircle,
  FaArrowRight
} from 'react-icons/fa';

// Mock data for services
const services = [
  {
    id: 1,
    title: 'Logo Design',
    description: 'Professional logo design for your brand identity',
    price: 99,
    rating: 4.9,
    reviews: 245,
    delivery: '3 days',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    seller: {
      name: 'DesignMasters',
      avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
      level: 'Top Rated',
      responseTime: '1 hour'
    },
    tags: ['Logo', 'Branding', 'Vector']
  },
  {
    id: 2,
    title: 'Social Media Graphics',
    description: 'Eye-catching graphics for all your social media platforms',
    price: 79,
    rating: 4.8,
    reviews: 187,
    delivery: '2 days',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    seller: {
      name: 'SocialDesigners',
      avatar: 'https://randomuser.me/api/portraits/men/44.jpg',
      level: 'Level 2',
      responseTime: '2 hours'
    },
    tags: ['Social Media', 'Instagram', 'Facebook']
  },
  {
    id: 3,
    title: 'Business Card Design',
    description: 'Professional business card designs that stand out',
    price: 49,
    rating: 4.7,
    reviews: 132,
    delivery: '1 day',
    image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    seller: {
      name: 'CardCrafters',
      avatar: 'https://randomuser.me/api/portraits/women/67.jpg',
      level: 'Level 1',
      responseTime: '3 hours'
    },
    tags: ['Business Cards', 'Print Design', 'Branding']
  },
  {
    id: 4,
    title: 'Website Design',
    description: 'Modern and responsive website designs',
    price: 299,
    rating: 4.9,
    reviews: 98,
    delivery: '5 days',
    image: 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    seller: {
      name: 'WebDesigners',
      avatar: 'https://randomuser.me/api/portraits/men/33.jpg',
      level: 'Top Rated',
      responseTime: '1 hour'
    },
    tags: ['Web Design', 'UI/UX', 'Responsive']
  },
  {
    id: 5,
    title: 'T-Shirt Design',
    description: 'Creative t-shirt designs for your brand or event',
    price: 69,
    rating: 4.8,
    reviews: 156,
    delivery: '2 days',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    seller: {
      name: 'TeeDesigners',
      avatar: 'https://randomuser.me/api/portraits/women/22.jpg',
      level: 'Level 2',
      responseTime: '2 hours'
    },
    tags: ['T-Shirt', 'Apparel', 'Print Design']
  },
  {
    id: 6,
    title: 'Packaging Design',
    description: 'Professional packaging design for your products',
    price: 149,
    rating: 4.7,
    reviews: 87,
    delivery: '4 days',
    image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    seller: {
      name: 'PackageDesigners',
      avatar: 'https://randomuser.me/api/portraits/men/68.jpg',
      level: 'Top Rated',
      responseTime: '1 hour'
    },
    tags: ['Packaging', 'Product Design', '3D']
  }
];

// Categories for filtering
const categories = [
  { id: 'logo', name: 'Logo Design', icon: <FaPalette /> },
  { id: 'social', name: 'Social Media', icon: <FaImage /> },
  { id: 'business', name: 'Business Cards', icon: <FaPencilAlt /> },
  { id: 'web', name: 'Web Design', icon: <FaFont /> },
  { id: 'tshirt', name: 'T-Shirt Design', icon: <FaTshirt /> },
  { id: 'package', name: 'Packaging', icon: <FaBox /> }
];

const GraphicsDesign = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  // Filter services based on selected category and search query
  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === 'all' || 
      service.tags.some(tag => tag.toLowerCase().includes(selectedCategory));
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort services based on selected sort option
  const sortedServices = [...filteredServices].sort((a, b) => {
    if (sortBy === 'popular') return b.rating - a.rating;
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-blue-600 mb-4 md:mb-0">
              TrustHire
            </Link>
            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder="Search design services..."
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="absolute right-2 top-2 text-gray-500">
                <FaSearch />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 bg-white p-4 rounded-lg shadow-sm h-fit">
            <h2 className="text-lg font-semibold mb-4">Categories</h2>
            <div className="space-y-2">
              <button
                className={`w-full text-left px-3 py-2 rounded ${
                  selectedCategory === 'all' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedCategory('all')}
              >
                All Categories
              </button>
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`w-full text-left px-3 py-2 rounded flex items-center ${
                    selectedCategory === category.id ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>

            <h2 className="text-lg font-semibold mt-6 mb-4">Sort By</h2>
            <div className="space-y-2">
              <button
                className={`w-full text-left px-3 py-2 rounded ${
                  sortBy === 'popular' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                }`}
                onClick={() => setSortBy('popular')}
              >
                Most Popular
              </button>
              <button
                className={`w-full text-left px-3 py-2 rounded ${
                  sortBy === 'price-low' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                }`}
                onClick={() => setSortBy('price-low')}
              >
                Price: Low to High
              </button>
              <button
                className={`w-full text-left px-3 py-2 rounded ${
                  sortBy === 'price-high' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                }`}
                onClick={() => setSortBy('price-high')}
              >
                Price: High to Low
              </button>
            </div>
          </div>

          {/* Services Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold">Graphics & Design Services</h1>
              <div className="flex items-center text-sm text-gray-600">
                <FaFilter className="mr-1" />
                <span>{sortedServices.length} services found</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedServices.map(service => (
                <motion.div
                  key={service.id}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-lg shadow-sm overflow-hidden"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center mb-2">
                      <img 
                        src={service.seller.avatar} 
                        alt={service.seller.name} 
                        className="w-6 h-6 rounded-full mr-2"
                      />
                      <span className="text-sm font-medium">{service.seller.name}</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{service.title}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{service.description}</p>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <FaStar className="text-yellow-400 mr-1" />
                        <span className="font-medium">{service.rating}</span>
                        <span className="text-gray-500 text-sm ml-1">({service.reviews})</span>
                      </div>
                      <div className="flex items-center text-gray-500 text-sm">
                        <FaClock className="mr-1" />
                        <span>{service.delivery}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {service.tags.map((tag, index) => (
                        <span 
                          key={index} 
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-lg">${service.price}</span>
                      <Link 
                        href={`/services/graphics-design/${service.id}`}
                        className="btn-primary text-sm py-1 px-3"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">TrustHire</h3>
              <p className="text-gray-400">
                Find the perfect freelance services for your business
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <ul className="space-y-2">
                <li><Link href="/services/programming-tech" className="text-gray-400 hover:text-white">Programming & Tech</Link></li>
                <li><Link href="/services/graphics-design" className="text-gray-400 hover:text-white">Graphics & Design</Link></li>
                <li><Link href="/services/video-animation" className="text-gray-400 hover:text-white">Video & Animation</Link></li>
                <li><Link href="/services/music-audio" className="text-gray-400 hover:text-white">Music & Audio</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">About</h3>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
                <li><Link href="/careers" className="text-gray-400 hover:text-white">Careers</Link></li>
                <li><Link href="/press" className="text-gray-400 hover:text-white">Press & News</Link></li>
                <li><Link href="/partnerships" className="text-gray-400 hover:text-white">Partnerships</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><Link href="/help" className="text-gray-400 hover:text-white">Help & Support</Link></li>
                <li><Link href="/trust-safety" className="text-gray-400 hover:text-white">Trust & Safety</Link></li>
                <li><Link href="/selling" className="text-gray-400 hover:text-white">Selling on TrustHire</Link></li>
                <li><Link href="/buying" className="text-gray-400 hover:text-white">Buying on TrustHire</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>© 2023 TrustHire International Ltd. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

 