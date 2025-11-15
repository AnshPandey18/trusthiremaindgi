import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { motion } from 'framer-motion';
import Layout from '../../components/layout/Layout';
import CreateProjectModal from '../../components/projects/CreateProjectModal';
import { 
  FaPlus, 
  FaSearch, 
  FaFilter, 
  FaClock, 
  FaCalendarAlt,
  FaUsers,
  FaDollarSign,
  FaFileAlt,
  FaCheckCircle,
  FaSpinner,
  FaExclamationTriangle
} from 'react-icons/fa';

const ProjectManagement = () => {
  const { data: session } = useSession();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'E-commerce Website Development',
      client: 'Tech Solutions Inc.',
      status: 'in-progress',
      budget: 5000,
      deadline: '2024-05-15',
      progress: 65,
      team: 3,
      description: 'Develop a full-featured e-commerce platform with payment integration and inventory management.'
    },
    {
      id: 2,
      title: 'Mobile App UI/UX Design',
      client: 'Creative Studios',
      status: 'completed',
      budget: 3000,
      deadline: '2024-04-20',
      progress: 100,
      team: 2,
      description: 'Design modern and intuitive UI/UX for a fitness tracking mobile application.'
    },
    {
      id: 3,
      title: 'Content Marketing Strategy',
      client: 'Digital Marketing Co.',
      status: 'pending',
      budget: 2500,
      deadline: '2024-06-01',
      progress: 0,
      team: 1,
      description: 'Develop and implement a comprehensive content marketing strategy.'
    }
  ]);

  const handleCreateProject = (projectData: any) => {
    const newProject = {
      id: projects.length + 1,
      title: projectData.title,
      client: projectData.client,
      status: 'pending',
      budget: parseInt(projectData.budget),
      deadline: projectData.deadline,
      progress: 0,
      team: parseInt(projectData.teamSize),
      description: projectData.description
    };
    setProjects([...projects, newProject]);
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'all' || project.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Project Management</h1>
              <p className="mt-2 text-gray-600">Manage your projects and track progress</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700"
            >
              <FaPlus className="mr-2" />
              New Project
            </button>
          </div>

          {/* Search and Filter Section */}
          <div className="bg-white rounded-lg shadow p-4 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <FaSearch className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search projects..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`px-4 py-2 rounded-md ${
                    activeFilter === 'all'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveFilter('pending')}
                  className={`px-4 py-2 rounded-md ${
                    activeFilter === 'pending'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Pending
                </button>
                <button
                  onClick={() => setActiveFilter('in-progress')}
                  className={`px-4 py-2 rounded-md ${
                    activeFilter === 'in-progress'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  In Progress
                </button>
                <button
                  onClick={() => setActiveFilter('completed')}
                  className={`px-4 py-2 rounded-md ${
                    activeFilter === 'completed'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Completed
                </button>
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-lg shadow overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
                      <p className="text-sm text-gray-500">{project.client}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      project.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : project.status === 'in-progress'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {project.status.replace('-', ' ')}
                    </span>
                  </div>

                  <p className="mt-4 text-gray-600 text-sm">{project.description}</p>

                  <div className="mt-6 space-y-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <FaDollarSign className="mr-2" />
                      <span>Budget: ${project.budget.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <FaCalendarAlt className="mr-2" />
                      <span>Deadline: {new Date(project.deadline).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <FaUsers className="mr-2" />
                      <span>Team: {project.team} members</span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex justify-between text-sm text-gray-500 mb-2">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-emerald-600 h-2 rounded-full"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex justify-between">
                    <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
                      View Details
                    </button>
                    <button className="text-sm text-gray-600 hover:text-gray-700 font-medium">
                      Edit Project
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Create Project Modal */}
        <CreateProjectModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreateProject}
        />
      </div>
    </Layout>
  );
};

export default ProjectManagement; 