const { PrismaClient } = require('@prisma/client');
const { hash } = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // Create a sample client
  const client = await prisma.user.create({
    data: {
      email: 'client@example.com',
      password: await hash('password123', 12),
      name: 'John Doe',
      role: 'client',
    },
  });

  // Create sample projects
  const projects = [
    {
      title: 'E-commerce Website Development',
      description: 'Build a modern e-commerce website with React and Node.js. The website should include product listings, shopping cart, user authentication, and payment integration.',
      skills: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
      deliverables: [
        'Responsive e-commerce website',
        'User authentication system',
        'Product management dashboard',
        'Shopping cart functionality',
        'Payment integration',
      ],
      timeline: '2 months',
      budget: 5000,
      clientId: client.id,
      milestones: [
        {
          title: 'Initial Setup and Design',
          description: 'Set up project structure and create UI designs',
          amount: 1000,
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          title: 'Core Features',
          description: 'Implement product listing and shopping cart',
          amount: 2000,
          dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          title: 'Final Features and Testing',
          description: 'Add payment integration and complete testing',
          amount: 2000,
          dueDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ],
    },
    {
      title: 'Mobile App UI/UX Design',
      description: 'Design a modern and user-friendly UI/UX for a fitness tracking mobile application. The design should follow material design principles and include all necessary screens.',
      skills: ['UI/UX Design', 'Figma', 'Adobe XD', 'Material Design'],
      deliverables: [
        'High-fidelity UI designs',
        'Interactive prototypes',
        'Design system',
        'User flow diagrams',
      ],
      timeline: '3 weeks',
      budget: 2500,
      clientId: client.id,
      milestones: [
        {
          title: 'Research and Wireframes',
          description: 'Conduct user research and create wireframes',
          amount: 500,
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          title: 'UI Design',
          description: 'Create high-fidelity UI designs',
          amount: 1500,
          dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          title: 'Prototype and Documentation',
          description: 'Create interactive prototype and design documentation',
          amount: 500,
          dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ],
    },
  ];

  for (const project of projects) {
    await prisma.project.create({
      data: {
        title: project.title,
        description: project.description,
        skills: project.skills,
        deliverables: project.deliverables,
        timeline: project.timeline,
        budget: project.budget,
        clientId: project.clientId,
        milestones: {
          create: project.milestones,
        },
      },
    });
  }

  console.log('Database has been seeded. 🌱');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 