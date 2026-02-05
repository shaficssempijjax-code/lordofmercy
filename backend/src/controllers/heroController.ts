import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getHeroSection = async (req: Request, res: Response) => {
  try {
    let hero = await prisma.heroSection.findFirst({
      where: { isActive: true }
    });

    if (!hero) {
      // Create default hero section if not exists
      hero = await prisma.heroSection.create({
        data: {
          title: 'Lord of Mercy',
          subtitle: 'Nursery & Primary School',
          description: 'Nurturing young minds with faith, knowledge, and excellence in the heart of Lusaze, Kampala.',
          ctaPrimary: 'Apply Now',
          ctaSecondary: 'Learn More',
          isActive: true
        }
      });
    }

    return res.json({
      success: true,
      data: { hero }
    });
  } catch (error) {
    console.error('Get hero section error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getAllHeroSections = async (req: Request, res: Response) => {
  try {
    const heroes = await prisma.heroSection.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return res.json({
      success: true,
      data: { heroes }
    });
  } catch (error) {
    console.error('Get all hero sections error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const createHeroSection = async (req: Request, res: Response) => {
  try {
    const { title, subtitle, description, backgroundImage, ctaPrimary, ctaSecondary } = req.body;

    const hero = await prisma.heroSection.create({
      data: {
        title,
        subtitle,
        description,
        backgroundImage,
        ctaPrimary: ctaPrimary || 'Apply Now',
        ctaSecondary: ctaSecondary || 'Learn More',
        isActive: true
      }
    });

    return res.status(201).json({
      success: true,
      message: 'Hero section created successfully',
      data: { hero }
    });
  } catch (error) {
    console.error('Create hero section error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const updateHeroSection = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, subtitle, description, backgroundImage, ctaPrimary, ctaSecondary, isActive } = req.body;

    const hero = await prisma.heroSection.update({
      where: { id },
      data: {
        title,
        subtitle,
        description,
        backgroundImage,
        ctaPrimary,
        ctaSecondary,
        isActive
      }
    });

    return res.json({
      success: true,
      message: 'Hero section updated successfully',
      data: { hero }
    });
  } catch (error) {
    console.error('Update hero section error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const deleteHeroSection = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.heroSection.delete({
      where: { id }
    });

    return res.json({
      success: true,
      message: 'Hero section deleted successfully'
    });
  } catch (error) {
    console.error('Delete hero section error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
