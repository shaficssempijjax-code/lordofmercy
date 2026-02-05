import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAllSubscribers = async (req: Request, res: Response) => {
  try {
    const { isActive } = req.query;

    const whereClause: any = {};
    if (isActive !== undefined) {
      whereClause.isActive = isActive === 'true';
    }

    const subscribers = await prisma.newsletterSubscriber.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' }
    });

    return res.json({
      success: true,
      data: { subscribers }
    });
  } catch (error) {
    console.error('Get all subscribers error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const subscribe = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    // Check if already subscribed
    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email }
    });

    if (existing) {
      if (existing.isActive) {
        return res.status(400).json({
          success: false,
          message: 'Email is already subscribed'
        });
      } else {
        // Reactivate subscription
        const subscriber = await prisma.newsletterSubscriber.update({
          where: { email },
          data: { isActive: true }
        });

        return res.json({
          success: true,
          message: 'Subscription reactivated successfully',
          data: { subscriber }
        });
      }
    }

    const subscriber = await prisma.newsletterSubscriber.create({
      data: {
        email,
        isActive: true
      }
    });

    return res.status(201).json({
      success: true,
      message: 'Subscribed successfully',
      data: { subscriber }
    });
  } catch (error) {
    console.error('Subscribe error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const unsubscribe = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    const subscriber = await prisma.newsletterSubscriber.findUnique({
      where: { email }
    });

    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: 'Email not found'
      });
    }

    await prisma.newsletterSubscriber.update({
      where: { email },
      data: { isActive: false }
    });

    return res.json({
      success: true,
      message: 'Unsubscribed successfully'
    });
  } catch (error) {
    console.error('Unsubscribe error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const deleteSubscriber = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.newsletterSubscriber.delete({
      where: { id }
    });

    return res.json({
      success: true,
      message: 'Subscriber deleted successfully'
    });
  } catch (error) {
    console.error('Delete subscriber error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getSubscriberStats = async (req: Request, res: Response) => {
  try {
    const total = await prisma.newsletterSubscriber.count();
    const active = await prisma.newsletterSubscriber.count({ where: { isActive: true } });
    const inactive = await prisma.newsletterSubscriber.count({ where: { isActive: false } });

    return res.json({
      success: true,
      data: {
        stats: {
          total,
          active,
          inactive
        }
      }
    });
  } catch (error) {
    console.error('Get subscriber stats error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
