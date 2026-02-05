import { Request, Response } from 'express';
import { PrismaClient, ApplicationStatus } from '@prisma/client';

const prisma = new PrismaClient();

export const getAllApplications = async (req: Request, res: Response) => {
  try {
    const { status, search } = req.query;

    const whereClause: any = {};
    
    if (status) {
      whereClause.status = status as ApplicationStatus;
    }

    if (search) {
      whereClause.OR = [
        { parentName: { contains: search as string, mode: 'insensitive' } },
        { childName: { contains: search as string, mode: 'insensitive' } },
        { email: { contains: search as string, mode: 'insensitive' } }
      ];
    }

    const applications = await prisma.application.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' }
    });

    return res.json({
      success: true,
      data: { applications }
    });
  } catch (error) {
    console.error('Get all applications error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getApplicationById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const application = await prisma.application.findUnique({
      where: { id }
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    return res.json({
      success: true,
      data: { application }
    });
  } catch (error) {
    console.error('Get application by id error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const createApplication = async (req: Request, res: Response) => {
  try {
    const { parentName, email, phone, childName, childAge, grade, message } = req.body;

    const application = await prisma.application.create({
      data: {
        parentName,
        email,
        phone,
        childName,
        childAge: parseInt(childAge),
        grade,
        message,
        status: 'PENDING'
      }
    });

    return res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      data: { application }
    });
  } catch (error) {
    console.error('Create application error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const updateApplicationStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await prisma.application.update({
      where: { id },
      data: { status: status as ApplicationStatus }
    });

    return res.json({
      success: true,
      message: 'Application status updated successfully',
      data: { application }
    });
  } catch (error) {
    console.error('Update application status error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const deleteApplication = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.application.delete({
      where: { id }
    });

    return res.json({
      success: true,
      message: 'Application deleted successfully'
    });
  } catch (error) {
    console.error('Delete application error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getApplicationStats = async (req: Request, res: Response) => {
  try {
    const total = await prisma.application.count();
    const pending = await prisma.application.count({ where: { status: 'PENDING' } });
    const reviewing = await prisma.application.count({ where: { status: 'REVIEWING' } });
    const accepted = await prisma.application.count({ where: { status: 'ACCEPTED' } });
    const rejected = await prisma.application.count({ where: { status: 'REJECTED' } });

    return res.json({
      success: true,
      data: {
        stats: {
          total,
          pending,
          reviewing,
          accepted,
          rejected
        }
      }
    });
  } catch (error) {
    console.error('Get application stats error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
