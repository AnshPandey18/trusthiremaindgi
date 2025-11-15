import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useSession, signOut } from 'next-auth/react';
import Layout from '../components/layout/Layout';
import {
  FaCalendarAlt,
  FaFileAlt,
  FaUsers,
  FaChartLine,
  FaBell,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaStar,
  FaPlus,
  FaHourglassHalf,
  FaHourglassEnd,
  FaHourglassStart,
  FaMoneyBillWave,
  FaChartBar,
  FaChartPie,
  FaSignOutAlt,
} from 'react-icons/fa';
import { FiUser, FiMessageSquare, FiCheck, FiLogOut, FiBell } from 'react-icons/fi';
import Link from 'next/link';
import { formatInr, usdToInr, formatHourlyRateInr } from '../lib/currency';

interface Contract {
  id: string;
  title: string;
  freelancer: string;
  status: 'active' | 'completed' | 'pending';
  deadline: string;
  budget: number;
  progress: number;
  timeSpent: number;
  totalHours: number;
  hourlyRate: number;
  lastUpdated: string;
}

interface Schedule {
  id: string;
  title: string;
  date: string;
  type: 'meeting' | 'deadline' | 'milestone';
  description: string;
  priority: 'low' | 'medium' | 'high';
}

interface DashboardStats {
  activeContracts: number;
  totalBudget: number;
  upcomingDeadlines: number;
  activeFreelancers: number;
  totalHoursWorked: number;
  totalHoursRemaining: number;
  totalSpent: number;
  totalRemaining: number;
  averageProgress: number;
}

const ClientDashboard = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [schedule, setSchedule] = useState<Schedule[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    activeContracts: 0,
    totalBudget: 0,
    upcomingDeadlines: 0,
    activeFreelancers: 0,
    totalHoursWorked: 0,
    totalHoursRemaining: 0,
    totalSpent: 0,
    totalRemaining: 0,
    averageProgress: 0,
  });

  // Load mock data
  useEffect(() => {
    // Mock contracts data
    const mockContracts: Contract[] = [
      {
        id: '1',
        title: 'Website Redesign',
        freelancer: 'John Doe',
        status: 'active',
        deadline: '2023-12-15',
        budget: usdToInr(5000),
        progress: 65,
        timeSpent: 120,
        totalHours: 200,
        hourlyRate: usdToInr(25),
        lastUpdated: '2023-11-10',
      },
      {
        id: '2',
        title: 'Mobile App Development',
        freelancer: 'Jane Smith',
        status: 'active',
        deadline: '2023-12-30',
        budget: usdToInr(8000),
        progress: 40,
        timeSpent: 80,
        totalHours: 200,
        hourlyRate: usdToInr(40),
        lastUpdated: '2023-11-08',
      },
      {
        id: '3',
        title: 'Content Marketing Strategy',
        freelancer: 'Mike Johnson',
        status: 'completed',
        deadline: '2023-10-30',
        budget: usdToInr(3000),
        progress: 100,
        timeSpent: 60,
        totalHours: 60,
        hourlyRate: usdToInr(50),
        lastUpdated: '2023-10-28',
      },
      {
        id: '4',
        title: 'SEO Optimization',
        freelancer: 'Sarah Williams',
        status: 'pending',
        deadline: '2024-01-15',
        budget: usdToInr(2500),
        progress: 0,
        timeSpent: 0,
        totalHours: 50,
        hourlyRate: usdToInr(50),
        lastUpdated: '2023-11-01',
      },
    ];

    // Mock schedule data
    const mockSchedule: Schedule[] = [
      {
        id: '1',
        title: 'Project Kickoff Meeting',
        date: '2023-11-15T10:00:00',
        type: 'meeting',
        description: 'Initial meeting to discuss project requirements',
        priority: 'high',
      },
      {
        id: '2',
        title: 'Website Design Review',
        date: '2023-11-20T14:00:00',
        type: 'milestone',
        description: 'Review of website design mockups',
        priority: 'medium',
      },
      {
        id: '3',
        title: 'Mobile App Beta Release',
        date: '2023-12-10T00:00:00',
        type: 'deadline',
        description: 'Beta version of mobile app should be ready',
        priority: 'high',
      },
      {
        id: '4',
        title: 'Content Strategy Presentation',
        date: '2023-11-25T11:00:00',
        type: 'meeting',
        description: 'Presentation of content marketing strategy',
        priority: 'medium',
      },
    ];

    setContracts(mockContracts);
    setSchedule(mockSchedule);

    // Calculate dashboard stats
    const activeContracts = mockContracts.filter(c => c.status === 'active').length;
    const totalBudget = mockContracts.reduce((sum, c) => sum + c.budget, 0);
    const upcomingDeadlines = mockSchedule.filter(s => s.type === 'deadline').length;
    const activeFreelancers = new Set(mockContracts.map(c => c.freelancer)).size;
    const totalHoursWorked = mockContracts.reduce((sum, c) => sum + c.timeSpent, 0);
    const totalHoursRemaining = mockContracts.reduce((sum, c) => sum + (c.totalHours - c.timeSpent), 0);
    const totalSpent = mockContracts.reduce((sum, c) => sum + (c.timeSpent * c.hourlyRate), 0);
    const totalRemaining = totalBudget - totalSpent;
    const averageProgress = mockContracts.reduce((sum, c) => sum + c.progress, 0) / mockContracts.length;

    setStats({
      activeContracts,
      totalBudget,
      upcomingDeadlines,
      activeFreelancers,
      totalHoursWorked,
      totalHoursRemaining,
      totalSpent,
      totalRemaining,
      averageProgress,
    });
  }, []);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <FaChartLine /> },
    { id: 'contracts', label: 'Contracts', icon: <FaFileAlt /> },
    { id: 'schedule', label: 'Schedule', icon: <FaCalendarAlt /> },
    { id: 'freelancers', label: 'Freelancers', icon: <FaUsers /> },
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-700">Active Contracts</h3>
            <div className="p-2 bg-blue-100 rounded-full">
              <FaFileAlt className="h-5 w-5 text-blue-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-blue-600 mt-2">{stats.activeContracts}</p>
          <p className="text-sm text-gray-500 mt-1">Out of {contracts.length} total contracts</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-700">Total Budget</h3>
            <div className="p-2 bg-green-100 rounded-full">
              <FaMoneyBillWave className="h-5 w-5 text-green-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-green-600 mt-2">{formatInr(stats.totalBudget)}</p>
          <p className="text-sm text-gray-500 mt-1">{formatInr(stats.totalSpent)} spent</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-700">Hours Worked</h3>
            <div className="p-2 bg-purple-100 rounded-full">
              <FaHourglassHalf className="h-5 w-5 text-purple-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-purple-600 mt-2">{stats.totalHoursWorked}</p>
          <p className="text-sm text-gray-500 mt-1">{stats.totalHoursRemaining} hours remaining</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-700">Active Freelancers</h3>
            <div className="p-2 bg-orange-100 rounded-full">
              <FaUsers className="h-5 w-5 text-orange-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-orange-600 mt-2">{stats.activeFreelancers}</p>
          <p className="text-sm text-gray-500 mt-1">Working on your projects</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Contract Progress</h3>
          <div className="space-y-4">
            {contracts.map(contract => (
              <div key={contract.id}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-gray-700">{contract.title}</span>
                  <span className="text-sm font-medium text-gray-700">{contract.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className={`h-2.5 rounded-full ${
                      contract.progress < 30 ? 'bg-red-500' :
                      contract.progress < 70 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${contract.progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-gray-500">{contract.timeSpent} / {contract.totalHours} hours</span>
                  <span className="text-xs text-gray-500">{formatInr(contract.timeSpent * contract.hourlyRate)} spent</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Upcoming Deadlines</h3>
          <div className="space-y-4">
            {schedule
              .filter(event => event.type === 'deadline')
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .map(event => (
                <div key={event.id} className="flex items-start">
                  <div className={`p-2 rounded-full mr-4 ${
                    event.priority === 'high' ? 'bg-red-100' :
                    event.priority === 'medium' ? 'bg-yellow-100' : 'bg-green-100'
                  }`}>
                    <FaClock className={`h-5 w-5 ${
                      event.priority === 'high' ? 'text-red-600' :
                      event.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
                    }`} />
                  </div>
                  <div>
                    <h4 className="font-medium">{event.title}</h4>
                    <p className="text-sm text-gray-600">{event.description}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(event.date).toLocaleDateString()} at {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Budget Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col items-center p-4 bg-gray-50 rounded-lg">
            <FaMoneyBillWave className="h-8 w-8 text-green-600 mb-2" />
            <p className="text-sm text-gray-600">Total Budget</p>
            <p className="text-xl font-bold text-gray-800">{formatInr(stats.totalBudget)}</p>
          </div>
          <div className="flex flex-col items-center p-4 bg-gray-50 rounded-lg">
            <FaChartBar className="h-8 w-8 text-blue-600 mb-2" />
            <p className="text-sm text-gray-600">Spent</p>
            <p className="text-xl font-bold text-gray-800">{formatInr(stats.totalSpent)}</p>
            <p className="text-xs text-gray-500">{(stats.totalSpent / stats.totalBudget * 100).toFixed(1)}% of budget</p>
          </div>
          <div className="flex flex-col items-center p-4 bg-gray-50 rounded-lg">
            <FaChartPie className="h-8 w-8 text-purple-600 mb-2" />
            <p className="text-sm text-gray-600">Remaining</p>
            <p className="text-xl font-bold text-gray-800">{formatInr(stats.totalRemaining)}</p>
            <p className="text-xs text-gray-500">{(stats.totalRemaining / stats.totalBudget * 100).toFixed(1)}% of budget</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Chat Demo */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Messages</h2>
            <Link href="/messages" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <FiUser className="text-blue-600 text-xl" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-gray-900">Sarah Johnson</h3>
                  <span className="text-sm text-gray-500">2m ago</span>
                </div>
                <p className="text-sm text-gray-600 truncate">Hi, I'm interested in your project. Can we discuss the details?</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <FiUser className="text-purple-600 text-xl" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-gray-900">Michael Chen</h3>
                  <span className="text-sm text-gray-500">1h ago</span>
                </div>
                <p className="text-sm text-gray-600 truncate">I've completed the first milestone. Would you like to review it?</p>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Notifications</h2>
            <Link href="/notifications" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <FiCheck className="text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-900">New proposal received for "E-commerce Website Development"</p>
                <span className="text-xs text-gray-500">5 minutes ago</span>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <FiMessageSquare className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-900">Sarah Johnson sent you a message</p>
                <span className="text-xs text-gray-500">1 hour ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContracts = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Your Contracts</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center">
          <FaPlus className="mr-2" /> New Contract
        </button>
      </div>
      <div className="grid gap-4">
        {contracts.map(contract => (
          <div key={contract.id} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold">{contract.title}</h3>
                <p className="text-gray-600 mt-1">Freelancer: {contract.freelancer}</p>
                <div className="flex items-center mt-2">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    contract.status === 'active' ? 'bg-green-100 text-green-800' :
                    contract.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                  </span>
                  <span className="ml-2 text-sm text-gray-500">
                    Last updated: {new Date(contract.lastUpdated).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-gray-800">{formatInr(contract.budget)}</p>
                <p className="text-sm text-gray-500">Budget</p>
              </div>
            </div>
            
            <div className="mt-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Progress</span>
                <span>{contract.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    contract.progress < 30 ? 'bg-red-500' :
                    contract.progress < 70 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${contract.progress}%` }}
                ></div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center">
                  <FaHourglassStart className="h-5 w-5 text-blue-600 mr-2" />
                  <div>
                    <p className="text-sm text-gray-500">Time Spent</p>
                    <p className="font-semibold">{contract.timeSpent} hours</p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center">
                  <FaHourglassEnd className="h-5 w-5 text-orange-600 mr-2" />
                  <div>
                    <p className="text-sm text-gray-500">Time Remaining</p>
                    <p className="font-semibold">{contract.totalHours - contract.timeSpent} hours</p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center">
                  <FaMoneyBillWave className="h-5 w-5 text-green-600 mr-2" />
                  <div>
                    <p className="text-sm text-gray-500">Amount Spent</p>
                    <p className="font-semibold">{formatInr(contract.timeSpent * contract.hourlyRate)}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex justify-between items-center">
              <div className="text-sm text-gray-500">
                <FaCalendarAlt className="inline mr-1" /> Deadline: {new Date(contract.deadline).toLocaleDateString()}
              </div>
              <div className="flex space-x-2">
                <button className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                  View Details
                </button>
                <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200">
                  Message
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSchedule = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Schedule</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center">
          <FaPlus className="mr-2" /> Add Event
        </button>
      </div>
      <div className="grid gap-4">
        {schedule
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
          .map(event => (
            <div key={event.id} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start">
                <div className={`p-3 rounded-full mr-4 ${
                  event.type === 'meeting' ? 'bg-blue-100' :
                  event.type === 'deadline' ? 'bg-red-100' :
                  'bg-green-100'
                }`}>
                  {event.type === 'meeting' ? <FaUsers className="h-5 w-5 text-blue-600" /> :
                 event.type === 'deadline' ? <FaClock className="h-5 w-5 text-red-600" /> :
                 <FaCheckCircle className="h-5 w-5 text-green-600" />}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold">{event.title}</h3>
                      <p className="text-gray-600 mt-1">{event.description}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      event.priority === 'high' ? 'bg-red-100 text-red-800' :
                      event.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {event.priority.charAt(0).toUpperCase() + event.priority.slice(1)}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center text-sm text-gray-500">
                    <FaCalendarAlt className="mr-1" />
                    {new Date(event.date).toLocaleDateString()} at {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );

  const renderFreelancers = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Your Freelancers</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center">
          <FaPlus className="mr-2" /> Hire New Freelancer
        </button>
      </div>
      <div className="grid gap-4">
        {Array.from(new Set(contracts.map(c => c.freelancer))).map((freelancer, index) => {
          const freelancerContracts = contracts.filter(c => c.freelancer === freelancer);
          const activeContracts = freelancerContracts.filter(c => c.status === 'active').length;
          const totalEarnings = freelancerContracts.reduce((sum, c) => sum + (c.timeSpent * c.hourlyRate), 0);
          
          return (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-xl font-bold mr-4">
                  {freelancer.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-semibold">{freelancer}</h3>
                      <p className="text-gray-600 mt-1">Freelancer</p>
                    </div>
                    <div className="flex items-center">
                      <FaStar className="h-5 w-5 text-yellow-400 mr-1" />
                      <span className="font-semibold">4.8</span>
                      <span className="text-gray-500 text-sm ml-1">(24 reviews)</span>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-500">Active Contracts</p>
                      <p className="font-semibold">{activeContracts}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-500">Total Earnings</p>
                      <p className="font-semibold">{formatInr(totalEarnings)}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-500">Hourly Rate</p>
                      <p className="font-semibold">{formatInr(freelancerContracts[0]?.hourlyRate || 0)}/hr</p>
                    </div>
                  </div>
                  <div className="mt-4 flex space-x-2">
                    <button className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                      View Profile
                    </button>
                    <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200">
                      Message
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  if (status === 'loading') {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gray-100">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Client Dashboard</h1>
              <p className="mt-1 text-sm text-gray-500">
                Welcome back, {session?.user?.name || 'Client'}
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <div className="relative">
                <Link href="/messages" className="relative p-2 text-gray-600 hover:text-gray-900">
                  <FiMessageSquare className="w-6 h-6" />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </Link>
              </div>
              <div className="relative">
                <Link href="/notifications" className="relative p-2 text-gray-600 hover:text-gray-900">
                  <FiBell className="w-6 h-6" />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </Link>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                <FiLogOut className="mr-2" />
                Logout
              </button>
            </div>
          </div>

          <div className="flex flex-wrap space-x-0 space-y-2 md:space-y-0 md:space-x-4 mb-6">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 rounded-lg ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {tab.icon}
                <span className="ml-2">{tab.label}</span>
              </button>
            ))}
          </div>

          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'contracts' && renderContracts()}
          {activeTab === 'schedule' && renderSchedule()}
          {activeTab === 'freelancers' && renderFreelancers()}
        </div>
      </div>
    </Layout>
  );
};

export default ClientDashboard; 