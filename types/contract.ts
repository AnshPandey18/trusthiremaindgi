export interface Contract {
  id: string;
  title: string;
  description: string;
  clientId: string;
  freelancerId: string;
  status: 'draft' | 'pending' | 'active' | 'completed' | 'cancelled';
  budget: number;
  deadline: string;
  startDate: string;
  milestones: Milestone[];
  documents: Document[];
  schedule: ScheduleEvent[];
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'in_progress' | 'completed';
  deliverables: Deliverable[];
  payment: number;
}

export interface Deliverable {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'approved' | 'rejected';
  files: File[];
  feedback?: string;
  submittedAt?: string;
  approvedAt?: string;
}

export interface File {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  uploadedAt: string;
}

export interface Document {
  id: string;
  title: string;
  type: 'contract' | 'proposal' | 'invoice' | 'report' | 'other';
  url: string;
  createdAt: string;
  updatedAt: string;
}

export interface ScheduleEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'meeting' | 'deadline' | 'milestone';
  priority: 'low' | 'medium' | 'high';
  duration?: string;
  location?: string;
  participants: string[];
}

export interface ContractStats {
  totalContracts: number;
  activeContracts: number;
  completedContracts: number;
  totalEarnings: number;
  pendingPayments: number;
  completedPayments: number;
  averageRating: number;
  totalReviews: number;
}

export interface ContractFilters {
  status?: Contract['status'];
  dateRange?: {
    start: string;
    end: string;
  };
  budgetRange?: {
    min: number;
    max: number;
  };
  search?: string;
  sortBy?: 'date' | 'budget' | 'status';
  sortOrder?: 'asc' | 'desc';
}

export interface ContractSearchParams extends ContractFilters {
  page: number;
  limit: number;
}

export interface ContractSearchResponse {
  contracts: Contract[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
} 