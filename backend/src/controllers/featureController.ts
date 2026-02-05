import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAllFeatures = async (req: Request, res: Response) => {
  try {
    const features = await prisma.feature.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' }
    });

    return res.json({
      success: true,
      data: { features }
    });
  } catch (error) {
    console.error('Get all features error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getFeatureById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const feature = await prisma.feature.findUnique({
      where: { id }
    });

    if (!feature) {
      return res.status(404).json({
        success: false,
        message: 'Feature not found'
      });
    }

    return res.json({
      success: true,
      data: { feature }
    });
  } catch (error) {
    console.error('Get feature by id error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const createFeature = async (req: Request, res: Response) => {
  try {
    const { title, description, icon, order } = req.body;

    const feature = await prisma.feature.create({
      data: {
        title,
        description,
        icon: icon || 'star',
        order: order || 0,
        isActive: true
      }
    });

    return res.status(201).json({
      success: true,
      message: 'Feature created successfully',
      data: { feature }
    });
  } catch (error) {
    console.error('Create feature error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const updateFeature = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, icon, order, isActive } = req.body;

    const feature = await prisma.feature.update({
      where: { id },
      data: {
        title,
        description,
        icon,
        order,
        isActive
      }
    });

    return res.json({
      success: true,
      message: 'Feature updated successfully',
      data: { feature }
    });
  } catch (error) {
    console.error('Update feature error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const deleteFeature = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.feature.delete({
      where: { id }
    });

    return res.json({
      success: true,
      message: 'Feature deleted successfully'
    });
  } catch (error) {
    console.error('Delete feature error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
