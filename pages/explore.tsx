import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  FiSearch, FiFilter, FiX, FiClock, FiDollarSign, FiArrowRight, FiUser, FiCheck, 
  FiHome, FiBriefcase, FiMessageSquare, FiBell, FiSettings, FiLogOut, FiCode, 
  FiLayers, FiEdit, FiVideo, FiMic, FiGlobe, FiType, FiBarChart2, FiCamera, 
  FiShare2, FiBook, FiCpu, FiPackage, FiGrid, FiTrendingUp, FiFileText, FiStar,
  FiTrendingUp as FiTrending, FiZap, FiAward, FiUsers, FiMapPin, FiCalendar
} from 'react-icons/fi';
import { useSession } from 'next-auth/react';
import { FaExclamationTriangle, FaRegStar, FaStar } from 'react-icons/fa';
import PaymentModal from '../components/PaymentModal';
import { formatInr, usdToInr, formatUsdToInr, formatHourlyRateInr } from '../lib/currency';

// Mock data for projects
const mockProjects = [
  {
    id: '1',
    title: 'E-commerce Website Development',
    description: 'Looking for a skilled developer to build a modern e-commerce website with payment integration and inventory management.',
    skills: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    deliverables: ['Complete website', 'Payment integration', 'Admin dashboard'],
    timeline: '2 months',
    budget: usdToInr(5000),
    client: {
      name: 'John Smith',
      email: 'john@example.com'
    },
    milestones: [
      {
        title: 'Initial Setup',
        description: 'Basic website structure and design',
        amount: usdToInr(1500),
        dueDate: '2024-04-15'
      },
      {
        title: 'Core Features',
        description: 'Product listing and cart functionality',
        amount: usdToInr(2000),
        dueDate: '2024-05-01'
      },
      {
        title: 'Final Delivery',
        description: 'Payment integration and testing',
        amount: usdToInr(1500),
        dueDate: '2024-05-15'
      }
    ]
  },
  {
    id: '2',
    title: 'Mobile App UI/UX Design',
    description: 'Need a creative designer to create a modern and user-friendly interface for our fitness tracking app.',
    skills: ['Figma', 'UI/UX Design', 'Prototyping'],
    deliverables: ['Wireframes', 'High-fidelity designs', 'Prototype'],
    timeline: '1 month',
    budget: usdToInr(3000),
    client: {
      name: 'Sarah Johnson',
      email: 'sarah@example.com'
    },
    milestones: [
      {
        title: 'Wireframes',
        description: 'Initial wireframe designs',
        amount: usdToInr(1000),
        dueDate: '2024-04-10'
      },
      {
        title: 'Final Designs',
        description: 'Complete UI/UX designs',
        amount: usdToInr(2000),
        dueDate: '2024-04-25'
      }
    ]
  },
  {
    id: '3',
    title: 'Content Writing for Tech Blog',
    description: 'Seeking an experienced tech writer to create engaging content about web development and programming.',
    skills: ['Content Writing', 'Technical Writing', 'SEO'],
    deliverables: ['10 blog posts', 'SEO optimization', 'Content strategy'],
    timeline: '3 months',
    budget: usdToInr(2500),
    client: {
      name: 'Mike Brown',
      email: 'mike@example.com'
    },
    milestones: [
      {
        title: 'First Batch',
        description: 'First 4 blog posts',
        amount: usdToInr(1000),
        dueDate: '2024-04-20'
      },
      {
        title: 'Second Batch',
        description: 'Next 3 blog posts',
        amount: usdToInr(750),
        dueDate: '2024-05-20'
      },
      {
        title: 'Final Batch',
        description: 'Last 3 blog posts',
        amount: usdToInr(750),
        dueDate: '2024-06-20'
      }
    ]
  }
];

interface Project {
  id: string;
  title: string;
  description: string;
  skills: string[];
  deliverables: string[];
  timeline: string;
  budget: number;
  client: {
    name: string;
    email: string;  
  };
  milestones: {
    title: string;
    description: string;
    amount: number;
    dueDate: string;
  }[];
}

interface Filters {
  minBudget: string;
  maxBudget: string;
  skills: string[];
  experience: string;
  urgency: string;
  location: string;
}

const categories = [
  { icon: <FiCode />, name: 'Web & App Development', description: 'HTML, React, Flutter, APIs, Full-stack' },
  { icon: <FiLayers />, name: 'Graphic & UI/UX Design', description: 'Logos, Posters, App UI, Branding' },
  { icon: <FiEdit />, name: 'Content Writing & Blogging', description: 'SEO blogs, Scripts, Storytelling' },
  { icon: <FiVideo />, name: 'Video Editing & Animation', description: 'Reels, YouTube edits, Motion graphics' },
  { icon: <FiMic />, name: 'Voiceover & Dubbing', description: 'Ads, Audiobooks, Character voices' },
  { icon: <FiGlobe />, name: 'Translation & Language', description: 'Subtitles, Document translation' },
  { icon: <FiType />, name: 'Data Entry & Virtual Assistant', description: 'Typing, Organizing, Excel tasks' },
  { icon: <FiBarChart2 />, name: 'Data Analysis & Power BI', description: 'Excel, Tableau, Google Sheets' },
  { icon: <FiCamera />, name: 'Photography & Retouching', description: 'Product shots, Portrait touch-up' },
  { icon: <FiShare2 />, name: 'Social Media Management', description: 'Reels planning, Caption writing' },
  { icon: <FiBook />, name: 'Online Tutoring & Coaching', description: 'Academic, Fitness, Music, Coding' },
  { icon: <FiCpu />, name: 'Automation & Chatbots', description: 'Python scripts, AI automation' },
  { icon: <FiPackage />, name: 'Game Design & Development', description: 'Unity, Roblox, 2D/3D assets' },
  { icon: <FiGrid />, name: 'CAD & Architecture Design', description: '3D models, Floor plans' },
  { icon: <FiTrendingUp />, name: 'Digital Marketing & SEO', description: 'Ad setup, Google Analytics, SEO audits' },
  { icon: <FiFileText />, name: 'Resume & Portfolio Building', description: 'CV writing, LinkedIn Optimization' }
];

const featuredTasks = [
  {
    title: 'Create a landing page for a wellness startup',
    skills: ['HTML', 'Tailwind CSS', 'JS'],
    budget: usdToInr(3000),
    deadline: '2 days',
    urgent: false
  },
  {
    title: 'Edit 5 reels for Instagram (educational)',
    skills: ['Premiere Pro', 'Motion Graphics'],
    budget: usdToInr(1800),
    deadline: 'Urgent',
    urgent: true
  },
  {
    title: 'Translate 2 PDFs from English to Hindi',
    skills: ['Hindi proficiency', 'PDF editing'],
    budget: usdToInr(1200),
    deadline: '1 day',
    urgent: true
  },
  {
    title: 'Design a trifold brochure for tuition center',
    skills: ['Photoshop', 'Canva'],
    budget: usdToInr(1000),
    deadline: '3 days',
    urgent: false
  }
];

const subCategories: Record<string, Array<{ name: string; skills: string[] }>> = {
  'Web & App Development': [
    { name: 'Frontend Development', skills: ['React', 'Vue', 'Angular', 'HTML/CSS', 'JavaScript', 'TypeScript'] },
    { name: 'Backend Development', skills: ['Node.js', 'Python', 'PHP', 'Java', 'Ruby', 'Go'] },
    { name: 'Mobile Development', skills: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Xamarin'] },
    { name: 'Full Stack Development', skills: ['MERN Stack', 'MEAN Stack', 'LAMP Stack', 'Django'] },
    { name: 'E-commerce Development', skills: ['Shopify', 'WooCommerce', 'Magento', 'BigCommerce'] },
    { name: 'API Development', skills: ['REST APIs', 'GraphQL', 'WebSockets', 'gRPC'] }
  ],
  'Graphic & UI/UX Design': [
    { name: 'Logo Design', skills: ['Illustrator', 'Photoshop', 'Brand Identity', 'Typography'] },
    { name: 'UI/UX Design', skills: ['Figma', 'Adobe XD', 'Sketch', 'Wireframing', 'Prototyping'] },
    { name: 'Brand Identity', skills: ['Brand Guidelines', 'Visual Identity', 'Style Guides'] },
    { name: 'Print Design', skills: ['Brochures', 'Business Cards', 'Flyers', 'Packaging'] },
    { name: 'Social Media Graphics', skills: ['Instagram Posts', 'Facebook Covers', 'LinkedIn Banners'] },
    { name: 'Illustration', skills: ['Digital Art', 'Vector Graphics', 'Character Design'] }
  ],
  'Content Writing & Blogging': [
    { name: 'SEO Writing', skills: ['Keyword Research', 'Content Optimization', 'Meta Descriptions'] },
    { name: 'Technical Writing', skills: ['Documentation', 'User Guides', 'API Documentation'] },
    { name: 'Copywriting', skills: ['Ad Copy', 'Sales Pages', 'Email Marketing', 'Landing Pages'] },
    { name: 'Blog Writing', skills: ['Article Writing', 'Content Strategy', 'Guest Posting'] },
    { name: 'Creative Writing', skills: ['Storytelling', 'Script Writing', 'Poetry'] },
    { name: 'Academic Writing', skills: ['Research Papers', 'Thesis Writing', 'Case Studies'] }
  ],
  'Video Editing & Animation': [
    { name: 'Video Editing', skills: ['Premiere Pro', 'Final Cut Pro', 'DaVinci Resolve'] },
    { name: 'Motion Graphics', skills: ['After Effects', 'Motion Design', '2D Animation'] },
    { name: '3D Animation', skills: ['Blender', 'Maya', 'Cinema 4D'] },
    { name: 'YouTube Content', skills: ['Video Production', 'Channel Management', 'Thumbnail Design'] },
    { name: 'Social Media Videos', skills: ['Reels', 'TikTok', 'Short-form Content'] },
    { name: 'Corporate Videos', skills: ['Promotional Videos', 'Training Videos', 'Event Coverage'] }
  ],
  'Voiceover & Dubbing': [
    { name: 'Commercial Voiceover', skills: ['Advertisements', 'Radio Spots', 'Promotional Content'] },
    { name: 'Character Voice', skills: ['Animation', 'Video Games', 'Audiobooks'] },
    { name: 'Dubbing', skills: ['Film Dubbing', 'TV Shows', 'Documentaries'] },
    { name: 'Narration', skills: ['Documentaries', 'E-learning', 'Corporate Videos'] },
    { name: 'Audio Production', skills: ['Sound Editing', 'Audio Mixing', 'Noise Reduction'] }
  ],
  'Translation & Language': [
    { name: 'Document Translation', skills: ['Legal Documents', 'Technical Manuals', 'Academic Papers'] },
    { name: 'Website Localization', skills: ['Web Content', 'E-commerce', 'Software Localization'] },
    { name: 'Subtitling', skills: ['Video Subtitles', 'Closed Captions', 'SDH Subtitles'] },
    { name: 'Interpretation', skills: ['Simultaneous', 'Consecutive', 'Conference'] },
    { name: 'Language Tutoring', skills: ['ESL', 'Business English', 'Test Preparation'] }
  ],
  'Data Entry & Virtual Assistant': [
    { name: 'Data Processing', skills: ['Excel', 'Google Sheets', 'Data Analysis'] },
    { name: 'Administrative Support', skills: ['Email Management', 'Scheduling', 'Documentation'] },
    { name: 'Customer Service', skills: ['Email Support', 'Live Chat', 'Phone Support'] },
    { name: 'Research & Analysis', skills: ['Market Research', 'Competitor Analysis', 'Data Collection'] },
    { name: 'Project Management', skills: ['Task Management', 'Team Coordination', 'Progress Tracking'] }
  ],
  'Data Analysis & Power BI': [
    { name: 'Data Visualization', skills: ['Tableau', 'Power BI', 'Google Data Studio'] },
    { name: 'Business Intelligence', skills: ['Dashboard Creation', 'KPI Tracking', 'Performance Analysis'] },
    { name: 'Statistical Analysis', skills: ['R', 'Python', 'SPSS', 'SAS'] },
    { name: 'Database Management', skills: ['SQL', 'NoSQL', 'Data Warehousing'] },
    { name: 'Machine Learning', skills: ['Predictive Analytics', 'Data Mining', 'AI Models'] }
  ],
  'Photography & Retouching': [
    { name: 'Product Photography', skills: ['E-commerce', 'Commercial', 'Lifestyle'] },
    { name: 'Portrait Photography', skills: ['Headshots', 'Fashion', 'Lifestyle'] },
    { name: 'Photo Editing', skills: ['Photoshop', 'Lightroom', 'Color Correction'] },
    { name: 'Retouching', skills: ['Skin Retouching', 'Object Removal', 'Color Grading'] },
    { name: 'Event Photography', skills: ['Weddings', 'Corporate Events', 'Conferences'] }
  ],
  'Social Media Management': [
    { name: 'Content Creation', skills: ['Social Media Posts', 'Graphics', 'Video Content'] },
    { name: 'Community Management', skills: ['Engagement', 'Moderation', 'Customer Support'] },
    { name: 'Social Media Strategy', skills: ['Campaign Planning', 'Content Calendar', 'Analytics'] },
    { name: 'Influencer Marketing', skills: ['Outreach', 'Campaign Management', 'Partnerships'] },
    { name: 'Paid Advertising', skills: ['Facebook Ads', 'Instagram Ads', 'LinkedIn Ads'] }
  ],
  'Online Tutoring & Coaching': [
    { name: 'Academic Tutoring', skills: ['Mathematics', 'Science', 'Languages', 'Test Preparation'] },
    { name: 'Professional Coaching', skills: ['Career Development', 'Leadership', 'Business Skills'] },
    { name: 'Creative Arts', skills: ['Music', 'Art', 'Writing', 'Photography'] },
    { name: 'Fitness & Wellness', skills: ['Personal Training', 'Yoga', 'Nutrition', 'Meditation'] },
    { name: 'Technical Skills', skills: ['Programming', 'Design', 'Digital Marketing', 'Data Science'] }
  ],
  'Automation & Chatbots': [
    { name: 'Process Automation', skills: ['Python', 'RPA', 'Workflow Automation'] },
    { name: 'Chatbot Development', skills: ['Dialogflow', 'Microsoft Bot Framework', 'Custom Bots'] },
    { name: 'AI Integration', skills: ['Machine Learning', 'Natural Language Processing', 'Computer Vision'] },
    { name: 'API Integration', skills: ['Webhooks', 'Zapier', 'Custom Integrations'] },
    { name: 'Business Automation', skills: ['CRM Automation', 'Email Automation', 'Task Automation'] }
  ],
  'Game Design & Development': [
    { name: 'Game Development', skills: ['Unity', 'Unreal Engine', 'Godot', 'GameMaker'] },
    { name: '2D/3D Art', skills: ['Character Design', 'Environment Art', 'Asset Creation'] },
    { name: 'Game Design', skills: ['Level Design', 'Game Mechanics', 'Narrative Design'] },
    { name: 'Mobile Games', skills: ['iOS Games', 'Android Games', 'Cross-platform'] },
    { name: 'VR/AR Development', skills: ['Virtual Reality', 'Augmented Reality', 'Mixed Reality'] }
  ],
  'CAD & Architecture Design': [
    { name: 'Architectural Design', skills: ['AutoCAD', 'Revit', 'SketchUp', '3D Modeling'] },
    { name: 'Interior Design', skills: ['Space Planning', 'Furniture Design', 'Lighting Design'] },
    { name: 'Product Design', skills: ['Industrial Design', 'Prototyping', '3D Printing'] },
    { name: 'Landscape Design', skills: ['Garden Design', 'Urban Planning', 'Environmental Design'] },
    { name: 'Structural Design', skills: ['Structural Analysis', 'Building Information Modeling'] }
  ],
  'Digital Marketing & SEO': [
    { name: 'Search Engine Optimization', skills: ['Keyword Research', 'On-page SEO', 'Technical SEO'] },
    { name: 'Content Marketing', skills: ['Content Strategy', 'Blog Writing', 'Email Marketing'] },
    { name: 'Social Media Marketing', skills: ['Platform Management', 'Campaign Strategy', 'Analytics'] },
    { name: 'Pay-per-Click', skills: ['Google Ads', 'Facebook Ads', 'LinkedIn Ads'] },
    { name: 'Analytics & Reporting', skills: ['Google Analytics', 'Data Analysis', 'Performance Tracking'] }
  ],
  'Resume & Portfolio Building': [
    { name: 'Resume Writing', skills: ['CV Writing', 'Cover Letters', 'LinkedIn Profiles'] },
    { name: 'Portfolio Design', skills: ['Portfolio Websites', 'Case Studies', 'Project Showcases'] },
    { name: 'Career Coaching', skills: ['Interview Preparation', 'Career Planning', 'Skill Assessment'] },
    { name: 'Professional Branding', skills: ['Personal Branding', 'Online Presence', 'Networking'] },
    { name: 'Job Search Strategy', skills: ['Job Search Techniques', 'Networking', 'Application Strategy'] }
  ]
};

const topFreelancers = [
  {
    name: 'Sarah Johnson',
    title: 'Senior UI/UX Designer',
    rating: 4.9,
    completedProjects: 128,
    skills: ['Figma', 'Adobe XD', 'UI/UX Design'],
    hourlyRate: formatHourlyRateInr(45),
    image: '/images/freelancer1.jpg'
  },
  {
    name: 'Michael Chen',
    title: 'Full Stack Developer',
    rating: 4.8,
    completedProjects: 95,
    skills: ['React', 'Node.js', 'MongoDB'],
    hourlyRate: formatHourlyRateInr(50),
    image: '/images/freelancer2.jpg'
  },
  {
    name: 'Emma Wilson',
    title: 'Content Writer',
    rating: 4.7,
    completedProjects: 156,
    skills: ['SEO Writing', 'Copywriting', 'Blog Writing'],
    hourlyRate: formatHourlyRateInr(35),
    image: '/images/freelancer3.jpg'
  }
];

const pricingPlans = [
  {
    name: 'Basic',
    price: 'Free',
    features: [
      'Browse projects',
      'Basic profile',
      'Apply to 5 projects/month',
      'Basic search filters',
      'Email support'
    ],
    buttonText: 'Get Started',
    popular: false
  },
  {
    name: 'Professional',
    price: formatUsdToInr(29),
    period: '/month',
    features: [
      'Everything in Basic',
      'Unlimited project applications',
      'Advanced search filters',
      'Priority support',
      'Featured profile',
      'Project analytics'
    ],
    buttonText: 'Choose Plan',
    popular: true
  },
  {
    name: 'Enterprise',
    price: formatUsdToInr(99),
    period: '/month',
    features: [
      'Everything in Professional',
      'Dedicated account manager',
      'Custom integrations',
      'Team collaboration tools',
      'Advanced analytics',
      'API access'
    ],
    buttonText: 'Contact Sales',
    popular: false
  }
];

const PopularCategories = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Popular Categories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore thousands of projects across various categories and find the perfect match for your skills
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <motion.div
              key={category.name}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative group cursor-pointer ${
                selectedCategory === category.name ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setSelectedCategory(category.name)}
              onMouseEnter={() => setHoveredCategory(category.name)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 h-full border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-4 bg-blue-50 rounded-xl text-blue-600 transform group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <motion.div
                    initial={false}
                    animate={{ rotate: hoveredCategory === category.name ? 45 : 0 }}
                    className="text-gray-400 group-hover:text-blue-500 transition-colors"
                  >
                    <FiArrowRight className="w-5 h-5" />
                  </motion.div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  {category.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {subCategories[category.name]?.slice(0, 3).map((sub, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 text-xs font-medium bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
                    >
                      {sub.name}
                    </span>
                  ))}
                  {subCategories[category.name]?.length > 3 && (
                    <span className="px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors">
                      +{subCategories[category.name].length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Selected Category Details */}
        <AnimatePresence>
          {selectedCategory && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-16 bg-white rounded-2xl shadow-xl p-10 border border-gray-100"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-4">
                  <div className="p-4 bg-blue-50 rounded-xl text-blue-600">
                    {categories.find(c => c.name === selectedCategory)?.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">
                    {selectedCategory}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <FiX className="text-gray-500 w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {subCategories[selectedCategory]?.map((subCategory, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors border border-gray-100"
                  >
                    <h4 className="text-lg font-bold text-gray-900 mb-4">
                      {subCategory.name}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {subCategory.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1.5 text-sm font-medium bg-white text-gray-700 rounded-full border border-gray-200 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 flex justify-center">
                <button className="px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold flex items-center space-x-3 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                  <span>View All Projects</span>
                  <FiArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center space-x-5">
              <div className="p-4 bg-blue-50 rounded-xl text-blue-600">
                <FiTrendingUp className="text-2xl" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">1,234</p>
                <p className="text-gray-600 font-medium">Active Projects</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center space-x-5">
              <div className="p-4 bg-purple-50 rounded-xl text-purple-600">
                <FiUsers className="text-2xl" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">5,678</p>
                <p className="text-gray-600 font-medium">Freelancers</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center space-x-5">
              <div className="p-4 bg-green-50 rounded-xl text-green-600">
                <FiAward className="text-2xl" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">98%</p>
                <p className="text-gray-600 font-medium">Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ExplorePage = () => {
  const { data: session } = useSession();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean }>>([
    { text: "Hi! I'm your TrustHire assistant. How can I help you today?", isUser: false }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [filters, setFilters] = useState<Filters>({
    minBudget: '',
    maxBudget: '',
    skills: [],
    experience: '',
    urgency: '',
    location: '',
  });
  const [selectedPlan, setSelectedPlan] = useState<{
    name: string;
    price: number;
    features: string[];
  } | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { text: inputMessage, isUser: true }]);
    
    // Generate bot response
    const response = generateBotResponse(inputMessage.toLowerCase());
    
    // Add bot response after a short delay
    setTimeout(() => {
      setMessages(prev => [...prev, { text: response, isUser: false }]);
    }, 500);

    setInputMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const generateBotResponse = (message: string): string => {
    if (message.includes('help') || message.includes('what can you do')) {
      return "I can help you with:\n• Finding projects that match your skills\n• Understanding how TrustHire works\n• Explaining our pricing plans\n• Navigating the platform\n• Answering questions about freelancing\n\nWhat would you like to know more about?";
    }
    if (message.includes('how does it work') || message.includes('how to use')) {
      return "TrustHire works in 3 simple steps:\n1. Create your profile and showcase your skills\n2. Browse projects or get matched with clients\n3. Apply, get hired, and start working!\n\nWould you like me to explain any of these steps in detail?";
    }
    if (message.includes('pricing') || message.includes('cost') || message.includes('price')) {
      return `We offer three pricing plans:\n• Basic (Free): Browse projects and basic features\n• Professional (${formatUsdToInr(29)}/month): Unlimited applications and advanced features\n• Enterprise (${formatUsdToInr(99)}/month): Custom solutions for teams\n\nWould you like to know more about any specific plan?`;
    }
    if (message.includes('find project') || message.includes('search')) {
      return "You can find projects by:\n• Using the search bar at the top\n• Browsing categories\n• Checking featured tasks\n• Using filters for budget, skills, etc.\n\nWould you like me to show you how to use any of these features?";
    }
    if (message.includes('skill') || message.includes('expertise')) {
      return "TrustHire supports various skills including:\n• Web & App Development\n• Design & Creative\n• Writing & Translation\n• Digital Marketing\n• And many more!\n\nWhat skills would you like to explore?";
    }
    if (message.includes('payment') || message.includes('earn') || message.includes('money')) {
      return "On TrustHire, you can earn money by:\n• Completing projects for clients\n• Setting your own rates\n• Getting paid securely through our platform\n• Building long-term client relationships\n\nWould you like to know more about our payment system?";
    }
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hello! I'm here to help you navigate TrustHire. You can ask me about:\n• How to find projects\n• How to get started\n• Our pricing plans\n• Platform features\n\nWhat would you like to know?";
    }
    return "I'm here to help you with TrustHire! You can ask me about:\n• How to find projects\n• How to get started\n• Our pricing plans\n• Platform features\n\nWhat would you like to know?";
  };

  const handlePlanSelect = (plan: { name: string; price: number; features: string[] }) => {
    setSelectedPlan(plan);
    setShowPaymentModal(true);
  };

  const handleClosePaymentModal = () => {
    setShowPaymentModal(false);
    setSelectedPlan(null);
  };

  const filteredProjects = mockProjects.filter((project: Project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesBudget = (!filters.minBudget || project.budget >= Number(filters.minBudget)) &&
      (!filters.maxBudget || project.budget <= Number(filters.maxBudget));
    
    const matchesSkills = filters.skills.length === 0 ||
      filters.skills.every(skill => project.skills.includes(skill));
    
    return matchesSearch && matchesBudget && matchesSkills;
  });

  const handleSkillInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const value = (e.target as HTMLInputElement).value.trim();
      if (value) {
        setFilters({
          ...filters,
          skills: [...filters.skills, value],
        });
        (e.target as HTMLInputElement).value = '';
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-800 text-transparent bg-clip-text">
                TrustHire
              </Link>
              <div className="hidden md:flex space-x-6">
                <Link href="/" className="flex items-center text-gray-700 hover:text-emerald-600 transition-colors">
                  <FiHome className="mr-1" />
                  Home
                </Link>
                <Link href="/explore" className="flex items-center text-emerald-600 font-medium">
                  <FiBriefcase className="mr-1" />
                  Explore
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {session ? (
                <div className="flex items-center space-x-4">
                  <div className="relative group">
                    <button className="flex items-center text-gray-700 hover:text-emerald-600">
                      <FiSettings className="text-xl" />
                    </button>
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block">
                      <Link href="/profile" className="block px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600">
                        Profile Settings
                      </Link>
                      <Link href="/account" className="block px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600">
                        Account Settings
                      </Link>
                      <Link href="/api/auth/signout" className="block px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600">
                        <FiLogOut className="inline mr-2" />
                        Sign Out
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link
                    href="/auth/signin"
                    className="px-4 py-2 text-emerald-600 border border-emerald-600 rounded-md hover:bg-emerald-50 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Explore Thousands of Freelance Opportunities – Your Skills. Your Freedom.
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover trending projects, top categories, and instant gigs curated for your strengths.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/explore/projects" className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium flex items-center gap-2">
              <FiSearch />
              Browse Projects
            </Link>
            <Link href="/post-service" className="px-6 py-3 bg-white text-emerald-600 border border-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors font-medium flex items-center gap-2">
              <FiBriefcase />
              Post Your Service
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-100 rounded-full">
                <FiTrending className="text-2xl text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">1,234</p>
                <p className="text-gray-600">Active Projects</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <FiUsers className="text-2xl text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">5,678</p>
                <p className="text-gray-600">Freelancers</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-full">
                <FiAward className="text-2xl text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{formatInr(usdToInr(1200000))}</p>
                <p className="text-gray-600">Paid to Freelancers</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-100 rounded-full">
                <FiZap className="text-2xl text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">98%</p>
                <p className="text-gray-600">Success Rate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Simple, transparent pricing
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Choose the plan that's right for you
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {/* Basic Plan */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="px-6 py-8">
                  <h3 className="text-2xl font-semibold text-gray-900">Basic</h3>
                  <p className="mt-4 text-gray-500">Perfect for small projects</p>
                  <p className="mt-8">
                    <span className="text-4xl font-extrabold text-gray-900">{formatUsdToInr(29)}</span>
                    <span className="text-base font-medium text-gray-500">/month</span>
                  </p>
                  <ul className="mt-6 space-y-4">
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <FiCheck className="h-6 w-6 text-green-500" />
                      </div>
                      <p className="ml-3 text-base text-gray-700">Up to 5 active projects</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <FiCheck className="h-6 w-6 text-green-500" />
                      </div>
                      <p className="ml-3 text-base text-gray-700">Basic support</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <FiCheck className="h-6 w-6 text-green-500" />
                      </div>
                      <p className="ml-3 text-base text-gray-700">Standard matching</p>
                    </li>
                  </ul>
                  <button
                    onClick={() => handlePlanSelect({
                      name: 'Basic',
                      price: 29,
                      features: ['Up to 5 active projects', 'Basic support', 'Standard matching']
                    })}
                    className="mt-8 block w-full bg-blue-600 text-white text-center py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
                  >
                    Get Started
                  </button>
                </div>
              </div>

              {/* Professional Plan */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-blue-500">
                <div className="px-6 py-8">
                  <div className="absolute top-0 right-0 -mt-4 mr-4">
                    <span className="inline-flex rounded-full bg-blue-600 px-4 py-1 text-sm font-semibold text-white">
                      Popular
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900">Professional</h3>
                  <p className="mt-4 text-gray-500">Best for growing businesses</p>
                  <p className="mt-8">
                    <span className="text-4xl font-extrabold text-gray-900">{formatUsdToInr(79)}</span>
                    <span className="text-base font-medium text-gray-500">/month</span>
                  </p>
                  <ul className="mt-6 space-y-4">
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <FiCheck className="h-6 w-6 text-green-500" />
                      </div>
                      <p className="ml-3 text-base text-gray-700">Unlimited projects</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <FiCheck className="h-6 w-6 text-green-500" />
                      </div>
                      <p className="ml-3 text-base text-gray-700">Priority support</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <FiCheck className="h-6 w-6 text-green-500" />
                      </div>
                      <p className="ml-3 text-base text-gray-700">Advanced matching</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <FiCheck className="h-6 w-6 text-green-500" />
                      </div>
                      <p className="ml-3 text-base text-gray-700">Analytics dashboard</p>
                    </li>
                  </ul>
                  <button
                    onClick={() => handlePlanSelect({
                      name: 'Professional',
                      price: 79,
                      features: ['Unlimited projects', 'Priority support', 'Advanced matching', 'Analytics dashboard']
                    })}
                    className="mt-8 block w-full bg-blue-600 text-white text-center py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
                  >
                    Get Started
                  </button>
                </div>
              </div>

              {/* Enterprise Plan */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="px-6 py-8">
                  <h3 className="text-2xl font-semibold text-gray-900">Enterprise</h3>
                  <p className="mt-4 text-gray-500">For large organizations</p>
                  <p className="mt-8">
                    <span className="text-4xl font-extrabold text-gray-900">{formatUsdToInr(199)}</span>
                    <span className="text-base font-medium text-gray-500">/month</span>
                  </p>
                  <ul className="mt-6 space-y-4">
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <FiCheck className="h-6 w-6 text-green-500" />
                      </div>
                      <p className="ml-3 text-base text-gray-700">Everything in Professional</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <FiCheck className="h-6 w-6 text-green-500" />
                      </div>
                      <p className="ml-3 text-base text-gray-700">Dedicated account manager</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <FiCheck className="h-6 w-6 text-green-500" />
                      </div>
                      <p className="ml-3 text-base text-gray-700">Custom integrations</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <FiCheck className="h-6 w-6 text-green-500" />
                      </div>
                      <p className="ml-3 text-base text-gray-700">SLA guarantee</p>
                    </li>
                  </ul>
                  <button
                    onClick={() => handlePlanSelect({
                      name: 'Enterprise',
                      price: 199,
                      features: ['Everything in Professional', 'Dedicated account manager', 'Custom integrations', 'SLA guarantee']
                    })}
                    className="mt-8 block w-full bg-blue-600 text-white text-center py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <PopularCategories />

        {/* Featured Tasks Section */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured & High-Demand Tasks</h2>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium">
                <FiTrending className="inline mr-2" />
                Trending
              </button>
              <button className="px-4 py-2 bg-white text-emerald-600 border border-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors font-medium">
                <FiZap className="inline mr-2" />
                Urgent
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTasks.map((task, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                    {task.urgent && (
                      <span className="px-2 py-1 text-xs bg-red-100 text-red-600 rounded-full">
                        Urgent
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {task.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 text-sm bg-emerald-100 text-emerald-800 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-gray-600">
                      <FiDollarSign className="mr-1" />
                      <span className="font-medium">{formatInr(task.budget)}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FiClock className="mr-1" />
                      <span className={task.urgent ? 'text-red-500 font-medium' : ''}>
                        {task.deadline}
                      </span>
                    </div>
                  </div>
                  <button className="w-full bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors font-medium">
                    Apply Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Top Freelancers Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Top Freelancers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topFreelancers.map((freelancer, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden">
                      {/* Add actual image here */}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{freelancer.name}</h3>
                      <p className="text-gray-600">{freelancer.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`text-sm ${
                            i < Math.floor(freelancer.rating)
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-gray-600">({freelancer.rating})</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {freelancer.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 text-xs bg-emerald-100 text-emerald-800 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <div className="text-gray-600">
                      <FiUsers className="inline mr-1" />
                      {freelancer.completedProjects} projects
                    </div>
                    <div className="text-gray-600">
                      <FiDollarSign className="inline mr-1" />
                      {freelancer.hourlyRate}/hr
                    </div>
                  </div>
                  <button className="w-full bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors font-medium">
                    Hire Me
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Enhanced Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-8 p-6 bg-white rounded-lg shadow-lg"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Filter Projects</h3>
              <button 
                onClick={() => setShowFilters(false)}
                className="text-gray-400 hover:text-gray-500"
              >
                <FiX size={20} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Existing budget filters */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min Budget
                </label>
                <input
                  type="number"
                  value={filters.minBudget}
                  onChange={(e) => setFilters({ ...filters, minBudget: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                  placeholder="₹0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Budget
                </label>
                <input
                  type="number"
                  value={filters.maxBudget}
                  onChange={(e) => setFilters({ ...filters, maxBudget: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                  placeholder="₹8,30,000"
                />
              </div>
              {/* New Experience Level Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Experience Level
                </label>
                <select
                  value={filters.experience}
                  onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                >
                  <option value="">Any Level</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="expert">Expert</option>
                </select>
              </div>
              {/* New Urgency Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Deadline Urgency
                </label>
                <select
                  value={filters.urgency}
                  onChange={(e) => setFilters({ ...filters, urgency: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                >
                  <option value="">Any Time</option>
                  <option value="urgent">Urgent</option>
                  <option value="1-3">1-3 days</option>
                  <option value="4-7">4-7 days</option>
                  <option value="7+">7+ days</option>
                </select>
              </div>
              {/* New Location Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <select
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                >
                  <option value="">Any Location</option>
                  <option value="remote">Remote Only</option>
                  <option value="local">Local Only</option>
                </select>
              </div>
              {/* Existing Skills Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Skills
                </label>
                <input
                  type="text"
                  placeholder="Add skills (comma separated)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                  onKeyDown={handleSkillInputKeyDown}
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {filters.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-emerald-100 text-emerald-800"
                    >
                      {skill}
                      <button
                        onClick={() => {
                          setFilters({
                            ...filters,
                            skills: filters.skills.filter((_, i) => i !== index),
                          });
                        }}
                        className="ml-2 text-emerald-600 hover:text-emerald-800"
                      >
                        <FiX size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300"
                onClick={() => setSelectedProject(project)}
              >
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.skills.slice(0, 3).map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 text-sm bg-emerald-100 text-emerald-800 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                    {project.skills.length > 3 && (
                      <span className="px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded-full">
                        +{project.skills.length - 3} more
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-600">
                      <FiDollarSign className="mr-1" />
                      <span className="font-medium">{formatInr(project.budget)}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FiClock className="mr-1" />
                      <span>{project.timeline}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <h3 className="text-xl font-medium text-gray-900 mb-2">No projects found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </div>
          )}
        </div>

        {/* Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedProject.title}
                    </h2>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="text-gray-400 hover:text-gray-500"
                    >
                      <FiX size={24} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          Project Description
                        </h3>
                        <p className="text-gray-600 whitespace-pre-line">
                          {selectedProject.description}
                        </p>
                      </div>

                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          Required Skills
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.skills.map((skill, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          Expected Deliverables
                        </h3>
                        <ul className="list-disc list-inside text-gray-600">
                          {selectedProject.deliverables.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          Project Timeline
                        </h3>
                        <p className="text-gray-600">{selectedProject.timeline}</p>
                      </div>
                    </div>

                    <div className="md:col-span-1">
                      <div className="bg-gray-50 rounded-lg p-6">
                        <div className="mb-6">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Budget
                          </h3>
                          <p className="text-3xl font-bold text-emerald-600">
                            {formatInr(selectedProject.budget)}
                          </p>
                        </div>

                        <div className="mb-6">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Client Information
                          </h3>
                          <div className="flex items-center text-gray-600">
                            <FiUser className="mr-2" />
                            <span>{selectedProject.client.name}</span>
                          </div>
                        </div>

                        <div className="mb-6">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Payment Milestones
                          </h3>
                          <div className="space-y-3">
                            {selectedProject.milestones.map((milestone, index) => (
                              <div
                                key={index}
                                className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm"
                              >
                                <div>
                                  <p className="font-medium text-gray-900">{milestone.title}</p>
                                  <p className="text-sm text-gray-500">
                                    Due: {new Date(milestone.dueDate).toLocaleDateString()}
                                  </p>
                                </div>
                                <div className="text-emerald-600 font-medium">
                                  {formatInr(milestone.amount)}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <button className="w-full bg-emerald-600 text-white py-3 px-4 rounded-lg hover:bg-emerald-700 transition-colors font-medium">
                          Apply for Project
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add chatbot component at the bottom of the page */}
        <div className="fixed bottom-4 right-4 z-50">
          {!showChat ? (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              onClick={() => setShowChat(true)}
              className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
            >
              <FiMessageSquare className="w-6 h-6" />
            </motion.button>
          ) : (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-white rounded-2xl shadow-xl p-4 w-80"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">TrustHire Assistant</h3>
                <button 
                  onClick={() => setShowChat(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FiX />
                </button>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 mb-4 h-64 overflow-y-auto">
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <div key={index} className={`flex items-start ${message.isUser ? 'justify-end' : ''}`}>
                      <div className={`rounded-lg p-3 max-w-[80%] ${
                        message.isUser 
                          ? 'bg-emerald-100' 
                          : 'bg-blue-100'
                      }`}>
                        <p className="text-sm text-gray-900 whitespace-pre-line">{message.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button 
                  onClick={handleSendMessage}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <FiArrowRight />
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Payment Modal */}
        {showPaymentModal && selectedPlan && (
          <PaymentModal
            isOpen={showPaymentModal}
            onClose={handleClosePaymentModal}
            plan={selectedPlan}
          />
        )}
      </main>
    </div>
  );
};

export default ExplorePage; 