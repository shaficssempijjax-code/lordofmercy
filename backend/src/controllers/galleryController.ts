import { Request, Response } from 'express';
import { PrismaClient, GalleryCategory } from '@prisma/client';

const prisma = new PrismaClient();

export const getAllGalleryImages = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;
    
    const whereClause: any = { isActive: true };
    if (category) {
      whereClause.category = category as GalleryCategory;
    }

    const images = await prisma.galleryImage.findMany({
      where: whereClause,
      orderBy: { order: 'asc' }
    });

    return res.json({
      success: true,
      data: { images }
    });
  } catch (error) {
    console.error('Get all gallery images error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getGalleryImageById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const image = await prisma.galleryImage.findUnique({
      where: { id }
    });

    if (!image) {
      return res.status(404).json({
        success: false,
        message: 'Gallery image not found'
      });
    }

    return res.json({
      success: true,
      data: { image }
    });
  } catch (error) {
    console.error('Get gallery image by id error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const createGalleryImage = async (req: Request, res: Response) => {
  try {
    const { title, category, image, order } = req.body;

    const galleryImage = await prisma.galleryImage.create({
      data: {
        title,
        category: category as GalleryCategory,
        image,
        order: order || 0,
        isActive: true
      }
    });

    return res.status(201).json({
      success: true,
      message: 'Gallery image created successfully',
      data: { image: galleryImage }
    });
  } catch (error) {
    console.error('Create gallery image error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const updateGalleryImage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, category, image, order, isActive } = req.body;

    const galleryImage = await prisma.galleryImage.update({
      where: { id },
      data: {
        title,
        category: category as GalleryCategory,
        image,
        order,
        isActive
      }
    });

    return res.json({
      success: true,
      message: 'Gallery image updated successfully',
      data: { image: galleryImage }
    });
  } catch (error) {
    console.error('Update gallery image error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const deleteGalleryImage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.galleryImage.delete({
      where: { id }
    });

    return res.json({
      success: true,
      message: 'Gallery image deleted successfully'
    });
  } catch (error) {
    console.error('Delete gallery image error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getGalleryCategories = async (req: Request, res: Response) => {
  try {
    const categories = Object.values(GalleryCategory);

    return res.json({
      success: true,
      data: { categories }
    });
  } catch (error) {
    console.error('Get gallery categories error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
