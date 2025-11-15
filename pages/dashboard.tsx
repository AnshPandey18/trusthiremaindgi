import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import { motion } from 'framer-motion';
import Layout from '../components/layout/Layout';
import Link from 'next/link';
import { mockUser, mockContracts } from '../data/mockData';
import ChatWindow from '../components/chat/ChatWindow';
import { 
  FaChartLine, 
  FaClock, 
  FaInbox, 
  FaBell, 
  FaRobot,
  FaPlus,
  FaFileAlt,
  FaCalendarAlt,
  FaTasks,
  FaUserFriends,
  FaChartBar,
  FaComments,
  FaFileUpload,
  FaVideo,
  FaPhone,
  FaUser,
  FaCheckCircle,
  FaHourglassHalf,
  FaExclamationTriangle,
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaDownload,
  FaCreditCard,
  FaUniversity,
  FaBitcoin,
  FaHome,
  FaSignOutAlt,
  FaThumbsUp,
  FaThumbsDown,
  FaSmile,
  FaFrown,
  FaMeh,
  FaCrown,
  FaCheck
} from 'react-icons/fa';

// Add role to User type
interface User {
  name: string;
  role: string;
  // ... other properties
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

const Dashboard = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [contracts] = useState(mockContracts);
  const [user] = useState<User>(mockUser);
  const [activeTab, setActiveTab] = useState('tasks');
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [projectStep, setProjectStep] = useState(1);
  const [showChat, setShowChat] = useState(false);
  const [projectData, setProjectData] = useState({
    title: '',
    description: '',
    budget: '',
    deadline: '',
    client: '',
    skills: []
  });

  // Mock plan data
  const userPlan = {
    name: 'Pro',
    status: 'trial',
    daysLeft: 2,
    features: ['Unlimited job applications', 'Priority support', 'Analytics dashboard'],
    upgradeUrl: '/pricing'
  };

  // Mock review data
  const reviews = [
    { id: 1, client: 'Tech Solutions Inc.', rating: 5, comment: 'Excellent work on the e-commerce platform. Delivered ahead of schedule with high quality.', date: '2023-06-15', project: 'E-commerce Platform', sentiment: 'positive' },
    { id: 2, client: 'Global Finance', rating: 4, comment: 'Good communication and technical skills. Would work with again.', date: '2023-06-01', project: 'Payment Gateway Integration', sentiment: 'positive' },
    { id: 3, client: 'HealthCare Plus', rating: 5, comment: 'Outstanding attention to detail and problem-solving abilities.', date: '2023-05-20', project: 'Patient Management System', sentiment: 'positive' },
    { id: 4, client: 'EduTech Solutions', rating: 3, comment: 'Work was completed but had some delays in communication.', date: '2023-05-10', project: 'Learning Management System', sentiment: 'neutral' },
  ];

  // Mock feedback data
  const feedbacks = [
    { id: 1, client: 'Tech Solutions Inc.', type: 'communication', rating: 4, comment: 'Very responsive and clear in communication.', date: '2023-06-10', sentiment: 'positive' },
    { id: 2, client: 'Global Finance', type: 'timeliness', rating: 5, comment: 'Always meets deadlines and delivers on time.', date: '2023-06-05', sentiment: 'positive' },
    { id: 3, client: 'HealthCare Plus', type: 'quality', rating: 5, comment: 'Exceptional quality of work and attention to detail.', date: '2023-05-25', sentiment: 'positive' },
    { id: 4, client: 'EduTech Solutions', type: 'communication', rating: 3, comment: 'Could improve response time during critical phases.', date: '2023-05-15', sentiment: 'neutral' },
  ];

  // Calculate average rating
  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  
  // Calculate rating distribution
  const ratingDistribution: Record<number, number> = {
    5: reviews.filter(r => r.rating === 5).length,
    4: reviews.filter(r => r.rating === 4).length,
    3: reviews.filter(r => r.rating === 3).length,
    2: reviews.filter(r => r.rating === 2).length,
    1: reviews.filter(r => r.rating === 1).length,
  };

  // Render stars based on rating
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (i - 0.5 <= rating) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-yellow-400" />);
      }
    }
    return stars;
  };

  // Get sentiment icon
  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <FaSmile className="text-green-500" />;
      case 'negative':
        return <FaFrown className="text-red-500" />;
      default:
        return <FaMeh className="text-yellow-500" />;
    }
  };

  // Handle project creation steps
  const handleProjectNext = () => {
    setProjectStep(prev => prev + 1);
  };

  const handleProjectBack = () => {
    setProjectStep(prev => prev - 1);
  };

  const handleProjectSubmit = () => {
    // In a real app, this would submit the project data
    setShowProjectModal(false);
    setProjectStep(1);
    // Reset form data
    setProjectData({
      title: '',
      description: '',
      budget: '',
      deadline: '',
      client: '',
      skills: []
    });
  };

  useEffect(() => {
    // No redirect to login page
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <Layout>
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
              <Link href="/pricing" className="flex items-center text-gray-700 hover:text-emerald-600 transition-colors">
                <FaCrown className="mr-1" /> Pricing
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="p-6 space-y-8">
        {/* Plan Status Banner */}
        {userPlan.status === 'trial' && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <FaCrown className="h-6 w-6 text-emerald-600" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-emerald-800">
                    {userPlan.daysLeft} days left in your trial
                  </h3>
                  <p className="text-sm text-emerald-700">
                    Upgrade to {userPlan.name} to unlock all features
                  </p>
                </div>
              </div>
              <Link
                href={userPlan.upgradeUrl}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700"
              >
                Upgrade Now
              </Link>
            </div>
          </div>
        )}

        {/* Work Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600">Active Tasks</p>
                <h3 className="text-2xl font-bold">12</h3>
              </div>
              <div className="bg-emerald-100 p-3 rounded-full">
                <FaTasks className="text-emerald-500 text-2xl" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Completed Today</span>
                <span className="font-semibold">5/8</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '62%' }}></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600">Time Tracked</p>
                <h3 className="text-2xl font-bold">4.5h</h3>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <FaClock className="text-blue-500 text-2xl" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Weekly Goal</span>
                <span className="font-semibold">22.5/40h</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '56%' }}></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600">Project Progress</p>
                <h3 className="text-2xl font-bold">75%</h3>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <FaChartLine className="text-purple-500 text-2xl" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Milestones</span>
                <span className="font-semibold">6/8</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600">Work Quality</p>
                <h3 className="text-2xl font-bold">92%</h3>
              </div>
              <div className="bg-yellow-100 p-3 rounded-full">
                <FaCheckCircle className="text-yellow-500 text-2xl" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Client Reviews</span>
                <span className="font-semibold">4.6/5</span>
                </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Tabs for Tasks, Reviews, and Feedback */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <div className="flex space-x-4">
                  <button 
                    className={`text-lg font-medium ${activeTab === 'tasks' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-gray-500'}`}
                    onClick={() => setActiveTab('tasks')}
                  >
                    Tasks
                  </button>
                  <button 
                    className={`text-lg font-medium ${activeTab === 'reviews' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-gray-500'}`}
                    onClick={() => setActiveTab('reviews')}
                  >
                    Reviews
                  </button>
                  <button 
                    className={`text-lg font-medium ${activeTab === 'feedback' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-gray-500'}`}
                    onClick={() => setActiveTab('feedback')}
                  >
                    Feedback
                  </button>
                </div>
                {activeTab === 'tasks' ? (
                  <Link href="/tasks/new" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center">
                    <FaPlus className="mr-2" />
                    New Task
                  </Link>
                ) : (
                  <Link href="/reviews/new" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center">
                    <FaPlus className="mr-2" />
                    Request Review
                  </Link>
                )}
              </div>

              {activeTab === 'tasks' ? (
                <div className="space-y-4">
                  {[
                    { id: 1, title: 'Implement user authentication', project: 'E-commerce Platform', priority: 'high', status: 'in-progress', timeSpent: '2.5h' },
                    { id: 2, title: 'Design dashboard layout', project: 'Admin Panel', priority: 'medium', status: 'pending', timeSpent: '0h' },
                    { id: 3, title: 'Fix payment gateway issues', project: 'Payment System', priority: 'high', status: 'completed', timeSpent: '1.5h' },
                    { id: 4, title: 'Write API documentation', project: 'Backend API', priority: 'low', status: 'in-progress', timeSpent: '1h' },
                    { id: 5, title: 'Optimize database queries', project: 'Performance Optimization', priority: 'high', status: 'pending', timeSpent: '0h' },
                    { id: 6, title: 'Create responsive landing page', project: 'Marketing Website', priority: 'medium', status: 'in-progress', timeSpent: '3h' },
                    { id: 7, title: 'Implement dark mode', project: 'UI Enhancement', priority: 'low', status: 'pending', timeSpent: '0h' },
                    { id: 8, title: 'Set up CI/CD pipeline', project: 'DevOps', priority: 'high', status: 'in-progress', timeSpent: '2h' },
                    { id: 9, title: 'Write unit tests', project: 'Testing', priority: 'medium', status: 'pending', timeSpent: '0h' },
                    { id: 10, title: 'Review pull requests', project: 'Code Review', priority: 'medium', status: 'in-progress', timeSpent: '1h' },
                    { id: 11, title: 'Update dependencies', project: 'Maintenance', priority: 'low', status: 'pending', timeSpent: '0h' },
                    { id: 12, title: 'Create user onboarding flow', project: 'User Experience', priority: 'high', status: 'pending', timeSpent: '0h' },
                    { id: 13, title: 'Implement search functionality', project: 'Search Feature', priority: 'medium', status: 'in-progress', timeSpent: '2h' },
                    { id: 14, title: 'Fix mobile responsiveness issues', project: 'Mobile App', priority: 'high', status: 'pending', timeSpent: '0h' },
                    { id: 15, title: 'Optimize image loading', project: 'Performance', priority: 'medium', status: 'completed', timeSpent: '1.5h' }
                  ].map((task) => (
                    <div key={task.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-800">{task.title}</h3>
                          <p className="text-sm text-gray-500">{task.project}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            task.priority === 'high' ? 'bg-red-100 text-red-800' : 
                            task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' : 
                            'bg-green-100 text-green-800'
                          }`}>
                            {task.priority}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            task.status === 'completed' ? 'bg-green-100 text-green-800' : 
                            task.status === 'in-progress' ? 'bg-blue-100 text-blue-800' : 
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {task.status}
                          </span>
                        </div>
                      </div>
                      <div className="mt-3 flex justify-between items-center">
                        <div className="flex items-center text-sm text-gray-500">
                          <FaClock className="mr-1" /> {task.timeSpent}
                    </div>
                        <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                          View Details
                        </button>
                </div>
                        </div>
                      ))}
                    </div>
              ) : activeTab === 'reviews' ? (
                <div className="space-y-6">
                  {reviews.map(review => (
                    <div key={review.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                          <div>
                          <h3 className="font-semibold text-gray-800">{review.project}</h3>
                          <p className="text-sm text-gray-500">{review.client}</p>
                          </div>
                          <div className="flex items-center">
                            <div className="flex mr-2">
                              {renderStars(review.rating)}
                            </div>
                          <div className="text-2xl">
                            {getSentimentIcon(review.sentiment)}
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 text-gray-600">{review.comment}</p>
                      <div className="mt-3 flex justify-between items-center">
                        <div className="text-sm text-gray-500">
                          {formatDate(review.date)}
                  </div>
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => setShowChat(true)}
                            className="text-emerald-600 hover:text-emerald-700 text-sm font-medium flex items-center"
                          >
                            <FaComments className="mr-1" /> Chat with Client
                          </button>
                          <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                            View Full Review
                          </button>
              </div>
            </div>
          </div>
                  ))}
              </div>
              ) : (
                <div className="space-y-6">
                  {feedbacks.map(feedback => (
                    <div key={feedback.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-800 capitalize">{feedback.type} Feedback</h3>
                          <p className="text-sm text-gray-500">{feedback.client}</p>
                </div>
                        <div className="flex items-center">
                          <div className="flex mr-2">
                            {renderStars(feedback.rating)}
                  </div>
                          <div className="text-2xl">
                            {getSentimentIcon(feedback.sentiment)}
                  </div>
                </div>
              </div>
                      <p className="mt-3 text-gray-600">{feedback.comment}</p>
                      <div className="mt-3 flex justify-between items-center">
                        <div className="text-sm text-gray-500">
                          {formatDate(feedback.date)}
            </div>
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => setShowChat(true)}
                            className="text-emerald-600 hover:text-emerald-700 text-sm font-medium flex items-center"
                          >
                            <FaComments className="mr-1" /> Chat with Client
                          </button>
                          <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                            View Details
                          </button>
              </div>
                    </div>
                  </div>
                ))}
                </div>
              )}
              </div>
            </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-2xl font-bold">
                  {user.name.charAt(0)}
              </div>
                <div className="ml-4">
                  <h3 className="font-semibold text-gray-800">{user.name}</h3>
                  <p className="text-sm text-gray-500">{user.role}</p>
                  <div className="mt-1 flex items-center">
                    <FaCrown className="text-emerald-600 mr-1" />
                    <span className="text-sm font-medium text-emerald-600">{userPlan.name} Plan</span>
                    </div>
                  </div>
                </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Profile Completion</span>
                  <span className="text-sm font-medium">85%</span>
                    </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg text-sm font-medium transition-colors">
                  Edit Profile
                </button>
                <Link
                  href={userPlan.upgradeUrl}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg text-sm font-medium transition-colors text-center"
                >
                  Upgrade Plan
                </Link>
              </div>
            </div>

            {/* Plan Features */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Your Plan Features</h3>
              <ul className="space-y-3">
                {userPlan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600">
                    <FaCheck className="text-emerald-500 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              {userPlan.status === 'trial' && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    Trial ends in {userPlan.daysLeft} days
                  </p>
                  <Link
                    href={userPlan.upgradeUrl}
                    className="mt-2 block text-center bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Upgrade to {userPlan.name}
                  </Link>
                  </div>
              )}
            </div>

            {/* Upcoming Events */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Upcoming Events</h3>
              <div className="space-y-4">
                {[
                  { title: 'Client Meeting', time: '10:00 AM', date: 'Today', type: 'meeting' },
                  { title: 'Project Deadline', time: '5:00 PM', date: 'Tomorrow', type: 'deadline' },
                  { title: 'Team Sync', time: '2:00 PM', date: 'Jun 15', type: 'meeting' },
                ].map((event, index) => (
                  <div key={index} className="flex items-start">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                      event.type === 'meeting' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'
                      }`}>
                      {event.type === 'meeting' ? <FaVideo /> : <FaCalendarAlt />}
                    </div>
                      <div>
                      <h4 className="font-medium text-gray-800">{event.title}</h4>
                      <p className="text-sm text-gray-500">{event.time} • {event.date}</p>
                      </div>
                    </div>
                ))}
          </div>
        </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="flex flex-col items-center justify-center p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <FaFileUpload className="text-emerald-600 text-xl mb-1" />
                  <span className="text-xs text-gray-700">Upload File</span>
                  </button>
                <button 
                  onClick={() => setShowChat(true)}
                  className="flex flex-col items-center justify-center p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <FaComments className="text-emerald-600 text-xl mb-1" />
                  <span className="text-xs text-gray-700">Messages</span>
                  </button>
                <button className="flex flex-col items-center justify-center p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <FaUserFriends className="text-emerald-600 text-xl mb-1" />
                  <span className="text-xs text-gray-700">Team</span>
                  </button>
                <button className="flex flex-col items-center justify-center p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <FaChartBar className="text-emerald-600 text-xl mb-1" />
                  <span className="text-xs text-gray-700">Reports</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Project Creation Modal */}
      {showProjectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Create New Project</h2>
                <button 
                  onClick={() => setShowProjectModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Progress Steps */}
              <div className="flex justify-between mb-8">
                <div className={`flex flex-col items-center ${projectStep >= 1 ? 'text-emerald-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                    projectStep >= 1 ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-400'
                  }`}>
                    1
                  </div>
                  <span className="text-xs">Details</span>
                </div>
                <div className={`flex flex-col items-center ${projectStep >= 2 ? 'text-emerald-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                    projectStep >= 2 ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-400'
                  }`}>
                    2
                  </div>
                  <span className="text-xs">Contract</span>
                </div>
                <div className={`flex flex-col items-center ${projectStep >= 3 ? 'text-emerald-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                    projectStep >= 3 ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-400'
                  }`}>
                    3
                  </div>
                  <span className="text-xs">Review</span>
                </div>
              </div>

              {/* Project Form */}
              {/* Add your project form components here */}
                  </div>
                  </div>
                </div>
              )}

      {/* Chat Window */}
      <ChatWindow 
        isOpen={showChat} 
        onClose={() => setShowChat(false)} 
        clientName="Tech Solutions Inc." 
      />
    </Layout>
  );
};

export default Dashboard; 