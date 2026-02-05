import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAllMessages = async (req: Request, res: Response) => {
  try {
    const { isRead } = req.query;

    const whereClause: any = {};
    if (isRead !== undefined) {
      whereClause.isRead = isRead === 'true';
    }

    const messages = await prisma.contactMessage.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' }
    });

    return res.json({
      success: true,
      data: { messages }
    });
  } catch (error) {
    console.error('Get all messages error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getMessageById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const message = await prisma.contactMessage.findUnique({
      where: { id }
    });

    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    // Mark as read when viewed
    if (!message.isRead) {
      await prisma.contactMessage.update({
        where: { id },
        data: { isRead: true }
      });
    }

    return res.json({
      success: true,
      data: { message }
    });
  } catch (error) {
    console.error('Get message by id error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const createMessage = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    const contactMessage = await prisma.contactMessage.create({
      data: {
        name,
        email,
        phone,
        subject,
        message,
        isRead: false
      }
    });

    return res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: { message: contactMessage }
    });
  } catch (error) {
    console.error('Create message error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { isRead } = req.body;

    const message = await prisma.contactMessage.update({
      where: { id },
      data: { isRead }
    });

    return res.json({
      success: true,
      message: 'Message status updated successfully',
      data: { message }
    });
  } catch (error) {
    console.error('Mark as read error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const deleteMessage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.contactMessage.delete({
      where: { id }
    });

    return res.json({
      success: true,
      message: 'Message deleted successfully'
    });
  } catch (error) {
    console.error('Delete message error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getMessageStats = async (req: Request, res: Response) => {
  try {
    const total = await prisma.contactMessage.count();
    const unread = await prisma.contactMessage.count({ where: { isRead: false } });
    const read = await prisma.contactMessage.count({ where: { isRead: true } });

    return res.json({
      success: true,
      data: {
        stats: {
          total,
          unread,
          read
        }
      }
    });
  } catch (error) {
    console.error('Get message stats error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
