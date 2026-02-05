import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getPageContent = async (req: Request, res: Response) => {
  try {
    const { page } = req.params;

    let pageContent = await prisma.pageContent.findUnique({
      where: { page }
    });

    if (!pageContent) {
      return res.status(404).json({
        success: false,
        message: 'Page content not found'
      });
    }

    return res.json({
      success: true,
      data: { 
        pageContent: {
          ...pageContent,
          content: JSON.parse(pageContent.content)
        }
      }
    });
  } catch (error) {
    console.error('Get page content error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getAllPageContents = async (req: Request, res: Response) => {
  try {
    const pageContents = await prisma.pageContent.findMany({
      orderBy: { page: 'asc' }
    });

    return res.json({
      success: true,
      data: { 
        pageContents: pageContents.map(pc => ({
          ...pc,
          content: JSON.parse(pc.content)
        }))
      }
    });
  } catch (error) {
    console.error('Get all page contents error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const createOrUpdatePageContent = async (req: Request, res: Response) => {
  try {
    const { page } = req.params;
    const { content, isActive } = req.body;

    const pageContent = await prisma.pageContent.upsert({
      where: { page },
      update: {
        content: JSON.stringify(content),
        isActive
      },
      create: {
        page,
        content: JSON.stringify(content),
        isActive: true
      }
    });

    return res.json({
      success: true,
      message: 'Page content saved successfully',
      data: { 
        pageContent: {
          ...pageContent,
          content: JSON.parse(pageContent.content)
        }
      }
    });
  } catch (error) {
    console.error('Create/update page content error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const deletePageContent = async (req: Request, res: Response) => {
  try {
    const { page } = req.params;

    await prisma.pageContent.delete({
      where: { page }
    });

    return res.json({
      success: true,
      message: 'Page content deleted successfully'
    });
  } catch (error) {
    console.error('Delete page content error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
