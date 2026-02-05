import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAllPrograms = async (req: Request, res: Response) => {
  try {
    const programs = await prisma.program.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' }
    });

    return res.json({
      success: true,
      data: { programs }
    });
  } catch (error) {
    console.error('Get all programs error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getProgramById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const program = await prisma.program.findUnique({
      where: { id }
    });

    if (!program) {
      return res.status(404).json({
        success: false,
        message: 'Program not found'
      });
    }

    return res.json({
      success: true,
      data: { program }
    });
  } catch (error) {
    console.error('Get program by id error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const createProgram = async (req: Request, res: Response) => {
  try {
    const { title, subtitle, description, features, image, order } = req.body;

    const program = await prisma.program.create({
      data: {
        title,
        subtitle,
        description,
        features: features || [],
        image,
        order: order || 0,
        isActive: true
      }
    });

    return res.status(201).json({
      success: true,
      message: 'Program created successfully',
      data: { program }
    });
  } catch (error) {
    console.error('Create program error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const updateProgram = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, subtitle, description, features, image, order, isActive } = req.body;

    const program = await prisma.program.update({
      where: { id },
      data: {
        title,
        subtitle,
        description,
        features,
        image,
        order,
        isActive
      }
    });

    return res.json({
      success: true,
      message: 'Program updated successfully',
      data: { program }
    });
  } catch (error) {
    console.error('Update program error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const deleteProgram = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.program.delete({
      where: { id }
    });

    return res.json({
      success: true,
      message: 'Program deleted successfully'
    });
  } catch (error) {
    console.error('Delete program error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
