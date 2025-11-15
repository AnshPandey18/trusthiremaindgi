import { NextApiRequest, NextApiResponse } from 'next';
import { getServerSession } from 'next-auth/next';
import { authOptions } from './auth/[...nextauth]';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getServerSession(req, res, authOptions);

  if (!session) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  if (req.method === 'GET') {
    try {
      const profile = await prisma.profile.findUnique({
        where: {
          userId: session.user.id,
        },
      });

      if (!profile) {
        return res.status(404).json({ message: 'Profile not found' });
      }

      return res.status(200).json(profile);
    } catch (error) {
      console.error('Error fetching profile:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  if (req.method === 'PUT') {
    try {
      const {
        title,
        bio,
        skills,
        experience,
        education,
        portfolioUrl,
        linkedinUrl,
        githubUrl,
        hourlyRate,
        availability,
        preferredWorkingHours,
        timezone,
        workDays,
        maxHoursPerWeek,
      } = req.body;

      const profile = await prisma.profile.update({
        where: {
          userId: session.user.id,
        },
        data: {
          title,
          bio,
          skills,
          experience,
          education,
          portfolioUrl,
          linkedinUrl,
          githubUrl,
          hourlyRate,
          availability,
          preferredWorkingHours,
          timezone,
          workDays,
          maxHoursPerWeek,
        },
      });

      return res.status(200).json(profile);
    } catch (error) {
      console.error('Error updating profile:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  return res.status(405).json({ message: 'Method not allowed' });
} 