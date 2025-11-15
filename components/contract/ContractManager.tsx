import React, { useState } from 'react';
import {
  FaFileAlt,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaStar,
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaFilter,
  FaSort,
} from 'react-icons/fa';
import {
  Contract,
  ContractStats,
  ContractFilters,
  ContractSearchParams,
  ContractSearchResponse,
} from '../../types/contract';

interface ContractManagerProps {
  contracts: Contract[];
  stats: ContractStats;
  onAddContract: (contract: Omit<Contract, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateContract: (contract: Contract) => void;
  onDeleteContract: (contractId: string) => void;
  onSearch: (params: ContractSearchParams) => Promise<ContractSearchResponse>;
  userType: 'client' | 'freelancer';
}

const ContractManager: React.FC<ContractManagerProps> = ({
  contracts,
  stats,
  onAddContract,
  onUpdateContract,
  onDeleteContract,
  onSearch,
  userType,
}) => {
  const [filters, setFilters] = useState<ContractFilters>({});
  const [searchParams, setSearchParams] = useState<ContractSearchParams>({
    page: 1,
    limit: 10,
  });
  const [isAddingContract, setIsAddingContract] = useState(false);
  const [editingContract, setEditingContract] = useState<Contract | null>(null);

  const handleSearch = async () => {
    const response = await onSearch({ ...searchParams, ...filters });
    // Handle search response
  };

  const handleFilterChange = (newFilters: Partial<ContractFilters>) => {
    setFilters({ ...filters, ...newFilters });
    handleSearch();
  };

  const renderStats = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-2">Total Contracts</h3>
        <p className="text-3xl font-bold text-blue-600">{stats.totalContracts}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-2">Active Contracts</h3>
        <p className="text-3xl font-bold text-green-600">{stats.activeContracts}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-2">Completed Contracts</h3>
        <p className="text-3xl font-bold text-purple-600">{stats.completedContracts}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-2">Total Earnings</h3>
        <p className="text-3xl font-bold text-orange-600">
          ${stats.totalEarnings.toLocaleString()}
        </p>
      </div>
    </div>
  );

  const renderFilters = () => (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6">
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Search contracts..."
            className="w-full p-2 border rounded"
            onChange={(e) => handleFilterChange({ search: e.target.value })}
          />
        </div>
        <div className="flex gap-4">
          <select
            className="p-2 border rounded"
            onChange={(e) => handleFilterChange({ status: e.target.value as Contract['status'] })}
          >
            <option value="">All Status</option>
            <option value="draft">Draft</option>
            <option value="pending">Pending</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select
            className="p-2 border rounded"
            onChange={(e) => handleFilterChange({ sortBy: e.target.value as ContractFilters['sortBy'] })}
          >
            <option value="date">Sort by Date</option>
            <option value="budget">Sort by Budget</option>
            <option value="status">Sort by Status</option>
          </select>
          <select
            className="p-2 border rounded"
            onChange={(e) => handleFilterChange({ sortOrder: e.target.value as 'asc' | 'desc' })}
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderContractList = () => (
    <div className="grid gap-4">
      {contracts.map((contract) => (
        <div key={contract.id} className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-semibold">{contract.title}</h3>
              <p className="text-gray-600 mt-1">{contract.description}</p>
              <div className="flex items-center space-x-4 mt-2">
                <span className={`px-3 py-1 rounded-full text-sm ${
                  contract.status === 'active' ? 'bg-green-100 text-green-800' :
                  contract.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                  contract.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  contract.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                </span>
                <span className="text-sm text-gray-500">
                  Budget: ${contract.budget.toLocaleString()}
                </span>
                <span className="text-sm text-gray-500">
                  Deadline: {new Date(contract.deadline).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setEditingContract(contract)}
                className="p-2 text-gray-600 hover:text-blue-600"
              >
                <FaEdit />
              </button>
              <button
                onClick={() => onDeleteContract(contract.id)}
                className="p-2 text-gray-600 hover:text-red-600"
              >
                <FaTrash />
              </button>
            </div>
          </div>
          <div className="mt-4">
            <h4 className="font-semibold mb-2">Milestones</h4>
            <div className="space-y-2">
              {contract.milestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded"
                >
                  <div>
                    <p className="font-medium">{milestone.title}</p>
                    <p className="text-sm text-gray-500">{milestone.description}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      milestone.status === 'completed' ? 'bg-green-100 text-green-800' :
                      milestone.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {milestone.status.replace('_', ' ').charAt(0).toUpperCase() +
                       milestone.status.slice(1)}
                    </span>
                    <span className="text-sm text-gray-500">
                      ${milestone.payment.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {renderStats()}
      {renderFilters()}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Contracts</h2>
        <button
          onClick={() => setIsAddingContract(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center"
        >
          <FaPlus className="mr-2" /> New Contract
        </button>
      </div>
      {renderContractList()}
    </div>
  );
};

export default ContractManager; 