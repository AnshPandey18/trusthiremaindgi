import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    console.log('Fetching projects from database...');
    
    // Check database connection
    await prisma.$connect();
    console.log('Database connection established');

    const projects = await prisma.project.findMany({
      include: {
        client: {
          select: {
            name: true,
          },
        },
      },
    });

    console.log(`Found ${projects.length} projects`);
    
    if (projects.length === 0) {
      console.log('No projects found in database');
    }

    return res.status(200).json(projects);
  } catch (error) {
    console.error('Error in /api/projects:', error);
    
    // Handle specific Prisma errors
    if (error instanceof Error) {
      if (error.message.includes('connect ECONNREFUSED')) {
        return res.status(500).json({ 
          message: 'Database connection failed. Please check if the database is running.',
          error: error.message 
        });
      }
    }
    
    return res.status(500).json({ 
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  } finally {
    await prisma.$disconnect();
  }
} 