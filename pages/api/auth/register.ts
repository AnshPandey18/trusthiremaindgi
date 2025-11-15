import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const {
      firstName,
      lastName,
      email,
      password,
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

    // Validate required fields
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name: `${firstName} ${lastName}`,
        role: 'freelancer',
        profile: {
          create: {
            title,
            bio,
            skills,
            experience: parseInt(experience) || 0,
            education,
            portfolioUrl,
            linkedinUrl,
            githubUrl,
            hourlyRate: parseFloat(hourlyRate) || 0,
            availability,
            preferredWorkingHours,
            timezone,
            workDays,
            maxHoursPerWeek,
          },
        },
      },
      include: {
        profile: true,
      },
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    return res.status(201).json({
      message: 'User created successfully',
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  } finally {
    await prisma.$disconnect();
  }
} 