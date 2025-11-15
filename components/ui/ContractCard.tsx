import { motion } from 'framer-motion';
import Link from 'next/link';

interface Contract {
  id: string;
  title: string;
  description: string;
  pricing: string;
  status: 'draft' | 'pending' | 'active' | 'completed';
  createdAt: string;
}

interface ContractCardProps {
  contract: Contract;
}

const ContractCard = ({ contract }: ContractCardProps) => {
  const getStatusColor = (status: Contract['status']) => {
    switch (status) {
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="card"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold">{contract.title}</h3>
        <span className={`px-2 py-1 rounded-full text-sm ${getStatusColor(contract.status)}`}>
          {contract.status}
        </span>
      </div>
      <p className="text-gray-600 mb-2">{contract.description}</p>
      <p className="text-primary-600 font-medium mb-4">{contract.pricing}</p>
      <p className="text-gray-500 text-sm mb-4">
        Created on {new Date(contract.createdAt).toLocaleDateString()}
      </p>
      <Link
        href={`/contract/${contract.id}`}
        className="text-primary-600 hover:text-primary-700 font-medium"
      >
        View Details →
      </Link>
    </motion.div>
  );
};

export default ContractCard; 