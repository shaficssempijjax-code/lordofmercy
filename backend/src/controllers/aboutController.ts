import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAboutSection = async (req: Request, res: Response) => {
  try {
    let about = await prisma.aboutSection.findFirst({
      where: { isActive: true }
    });

    if (!about) {
      // Create default about section if not exists
      about = await prisma.aboutSection.create({
        data: {
          title: 'Our Foundation',
          subtitle: 'Building a strong foundation for tomorrow\'s leaders through faith and education.',
          mission: 'To provide quality, holistic education that develops the intellectual, spiritual, moral, and physical potential of every child, preparing them to be responsible citizens and future leaders who serve God and community.',
          vision: 'To be a leading center of academic excellence and Christian values in Uganda, producing well-rounded individuals who excel academically, live uprightly, and contribute positively to society.',
          isActive: true
        }
      });
    }

    return res.json({
      success: true,
      data: { about }
    });
  } catch (error) {
    console.error('Get about section error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const updateAboutSection = async (req: Request, res: Response) => {
  try {
    const { title, subtitle, mission, vision, isActive } = req.body;

    let about = await prisma.aboutSection.findFirst();

    if (about) {
      about = await prisma.aboutSection.update({
        where: { id: about.id },
        data: {
          title,
          subtitle,
          mission,
          vision,
          isActive
        }
      });
    } else {
      about = await prisma.aboutSection.create({
        data: {
          title,
          subtitle,
          mission,
          vision,
          isActive: true
        }
      });
    }

    return res.json({
      success: true,
      message: 'About section updated successfully',
      data: { about }
    });
  } catch (error) {
    console.error('Update about section error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
