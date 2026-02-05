import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    // Get counts for various entities
    const [
      totalUsers,
      totalApplications,
      pendingApplications,
      totalMessages,
      unreadMessages,
      totalSubscribers,
      activeSubscribers,
      totalPrograms,
      totalGalleryImages,
      totalTestimonials
    ] = await Promise.all([
      prisma.user.count(),
      prisma.application.count(),
      prisma.application.count({ where: { status: 'PENDING' } }),
      prisma.contactMessage.count(),
      prisma.contactMessage.count({ where: { isRead: false } }),
      prisma.newsletterSubscriber.count(),
      prisma.newsletterSubscriber.count({ where: { isActive: true } }),
      prisma.program.count(),
      prisma.galleryImage.count(),
      prisma.testimonial.count()
    ]);

    // Get recent applications
    const recentApplications = await prisma.application.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        parentName: true,
        childName: true,
        status: true,
        createdAt: true
      }
    });

    // Get recent messages
    const recentMessages = await prisma.contactMessage.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        subject: true,
        isRead: true,
        createdAt: true
      }
    });

    return res.json({
      success: true,
      data: {
        stats: {
          users: totalUsers,
          applications: {
            total: totalApplications,
            pending: pendingApplications
          },
          messages: {
            total: totalMessages,
            unread: unreadMessages
          },
          subscribers: {
            total: totalSubscribers,
            active: activeSubscribers
          },
          programs: totalPrograms,
          galleryImages: totalGalleryImages,
          testimonials: totalTestimonials
        },
        recentApplications,
        recentMessages
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getRecentActivity = async (req: Request, res: Response) => {
  try {
    // Get recent applications
    const recentApplications = await prisma.application.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        parentName: true,
        childName: true,
        status: true,
        createdAt: true
      }
    });

    // Get recent messages
    const recentMessages = await prisma.contactMessage.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        subject: true,
        isRead: true,
        createdAt: true
      }
    });

    // Get recent subscribers
    const recentSubscribers = await prisma.newsletterSubscriber.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        email: true,
        isActive: true,
        createdAt: true
      }
    });

    // Combine and sort by date
    const activities = [
      ...recentApplications.map(a => ({
        type: 'application',
        id: a.id,
        title: `New application from ${a.parentName}`,
        description: `For ${a.childName}`,
        status: a.status,
        date: a.createdAt
      })),
      ...recentMessages.map(m => ({
        type: 'message',
        id: m.id,
        title: `New message from ${m.name}`,
        description: m.subject,
        status: m.isRead ? 'read' : 'unread',
        date: m.createdAt
      })),
      ...recentSubscribers.map(s => ({
        type: 'subscriber',
        id: s.id,
        title: `New subscriber`,
        description: s.email,
        status: s.isActive ? 'active' : 'inactive',
        date: s.createdAt
      }))
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 20);

    return res.json({
      success: true,
      data: { activities }
    });
  } catch (error) {
    console.error('Get recent activity error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
