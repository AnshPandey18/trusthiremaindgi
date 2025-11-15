import { formatUsdToInr, usdToInr } from '../lib/currency';

export interface Contract {
  id: string;
  title: string;
  description: string;
  terms: string;
  pricing: string;
  status: 'draft' | 'pending' | 'active' | 'completed';
  createdAt: string;
  deadline: string;
  milestoneStatus: string;
  paymentPending: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  profileStrength: number;
  earnings: {
    weekly: number;
    monthly: number;
  };
  notifications: {
    id: string;
    type: 'job' | 'payment' | 'message';
    message: string;
    timestamp: string;
  }[];
  aiSuggestions: {
    id: string;
    type: 'portfolio' | 'course' | 'skill';
    message: string;
  }[];
}

export const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  avatar: 'https://ui-avatars.com/api/?name=John+Doe',
  role: 'Senior Developer',
  profileStrength: 75,
  earnings: {
    weekly: usdToInr(2500),
    monthly: usdToInr(10000)
  },
  notifications: [
    {
      id: '1',
      type: 'job',
      message: 'New job matching your skills',
      timestamp: '2024-04-25T10:00:00Z'
    },
    {
      id: '2',
      type: 'payment',
      message: `Payment received: ${formatUsdToInr(1500)}`,
      timestamp: '2024-04-24T15:30:00Z'
    }
  ],
  aiSuggestions: [
    {
      id: '1',
      type: 'portfolio',
      message: 'Consider adding more portfolio items'
    },
    {
      id: '2',
      type: 'course',
      message: 'Recommended course: Advanced React Patterns'
    }
  ]
};

export const mockContracts: Contract[] = [
  {
    id: '1',
    title: 'Web Development Contract',
    description: 'Full-stack web development project for e-commerce platform',
    terms: 'Fixed price, 3-month timeline',
    pricing: formatUsdToInr(15000),
    status: 'active',
    createdAt: '2024-03-15T10:00:00Z',
    deadline: '2024-04-30T00:00:00Z',
    milestoneStatus: 'In Progress',
    paymentPending: usdToInr(5000)
  },
  {
    id: '2',
    title: 'Mobile App Development',
    description: 'iOS and Android app development for fitness tracking',
    terms: 'Hourly rate, 6-month timeline',
    pricing: formatUsdToInr(25000),
    status: 'pending',
    createdAt: '2024-03-10T15:30:00Z',
    deadline: '2024-05-15T00:00:00Z',
    milestoneStatus: 'Planning',
    paymentPending: usdToInr(25000)
  },
  {
    id: '3',
    title: 'UI/UX Design Project',
    description: 'User interface and experience design for SaaS platform',
    terms: 'Fixed price, 2-month timeline',
    pricing: formatUsdToInr(8000),
    status: 'completed',
    createdAt: '2024-02-28T09:15:00Z',
    deadline: '2024-04-15T00:00:00Z',
    milestoneStatus: 'Completed',
    paymentPending: 0
  },
  {
    id: '4',
    title: 'Content Writing Contract',
    description: 'Technical documentation and blog content creation',
    terms: 'Per word rate, ongoing',
    pricing: '₹8.30/word',
    status: 'draft',
    createdAt: '2024-03-20T14:45:00Z',
    deadline: '2024-05-01T00:00:00Z',
    milestoneStatus: 'Not Started',
    paymentPending: 0
  }
]; 